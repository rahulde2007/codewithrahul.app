import { GITHUB_USERNAME } from '../constants/github.js';

export interface PullRequestNode {
  title: string;
  url: string;
  createdAt: string;
  mergedAt?: string;
  closedAt?: string;
  additions: number;
  deletions: number;
  repository: {
    nameWithOwner: string;
    isPrivate: boolean;
  };
}

export interface PullRequestBucket {
  totalCount: number;
  nodes: PullRequestNode[];
}

export interface PullRequestsResponse {
  user: {
    merged: PullRequestBucket;
    open: PullRequestBucket;
    closed: PullRequestBucket;
  };
}

const PR_CACHE_TTL_MS = 15 * 60 * 1000;
let cachedPRs: { data: PullRequestsResponse; expiresAt: number } | null = null;

const filterPublic = (list: PullRequestNode[] = []): PullRequestNode[] =>
  list.filter((pr) => pr?.repository && !pr.repository.isPrivate);

const fetchPullRequestsViaGraphQL = async (token: string): Promise<PullRequestsResponse> => {
  const prQuery = `
    query($login: String!) {
      user(login: $login) {
        merged: pullRequests(first: 15, states: MERGED, orderBy: { field: UPDATED_AT, direction: DESC }) {
          totalCount
          nodes {
            title
            url
            createdAt
            mergedAt
            additions
            deletions
            repository {
              nameWithOwner
              isPrivate
            }
          }
        }
        open: pullRequests(first: 15, states: OPEN, orderBy: { field: UPDATED_AT, direction: DESC }) {
          totalCount
          nodes {
            title
            url
            createdAt
            additions
            deletions
            repository {
              nameWithOwner
              isPrivate
            }
          }
        }
        closed: pullRequests(first: 15, states: CLOSED, orderBy: { field: UPDATED_AT, direction: DESC }) {
          totalCount
          nodes {
            title
            url
            createdAt
            closedAt
            additions
            deletions
            repository {
              nameWithOwner
              isPrivate
            }
          }
        }
      }
    }
  `;

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'code-with-rahul',
    },
    body: JSON.stringify({
      query: prQuery,
      variables: { login: GITHUB_USERNAME },
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL API returned HTTP ${response.status}`);
  }

  const json = (await response.json()) as {
    data?: { user?: PullRequestsResponse['user'] };
    errors?: { message: string }[];
  };

  if (json.errors?.length || !json.data?.user) {
    throw new Error(json.errors?.[0]?.message || 'GitHub GraphQL returned no user data');
  }

  const user = json.data.user;
  return {
    user: {
      merged: {
        totalCount: user.merged?.totalCount || 0,
        nodes: filterPublic(user.merged?.nodes),
      },
      open: {
        totalCount: user.open?.totalCount || 0,
        nodes: filterPublic(user.open?.nodes),
      },
      closed: {
        totalCount: user.closed?.totalCount || 0,
        nodes: filterPublic(user.closed?.nodes),
      },
    },
  };
};

interface RestSearchIssueItem {
  title: string;
  html_url: string;
  state: 'open' | 'closed';
  created_at: string;
  closed_at: string | null;
  repository_url: string;
  pull_request?: {
    url?: string;
    merged_at?: string | null;
  };
}

const extractRepoNameWithOwner = (repositoryUrl: string): string => {
  const match = repositoryUrl.match(/\/repos\/([^/]+\/[^/]+)$/);
  return match ? match[1] : '';
};

const fetchSearchBucket = async (qualifier: string, state: 'merged' | 'open' | 'closed'): Promise<PullRequestBucket> => {
  const searchUrl = new URL('https://api.github.com/search/issues');
  searchUrl.searchParams.set('q', `author:${GITHUB_USERNAME} is:pr ${qualifier}`);
  searchUrl.searchParams.set('sort', 'updated');
  searchUrl.searchParams.set('order', 'desc');
  searchUrl.searchParams.set('per_page', '15');

  const response = await fetch(searchUrl, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'code-with-rahul',
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`GitHub REST Search API returned HTTP ${response.status}`);
  }

  const data = (await response.json()) as { total_count?: number; items?: RestSearchIssueItem[] };
  const items = (data.items || []).filter((item) => {
    const isMerged = Boolean(item.pull_request?.merged_at);
    if (state === 'merged') return isMerged;
    if (state === 'open') return item.state === 'open';
    return item.state === 'closed' && !isMerged;
  });

  const nodes = await Promise.all(
    items.map(async (item): Promise<PullRequestNode> => {
      let additions = 0;
      let deletions = 0;

      if (item.pull_request?.url) {
        try {
          const detailRes = await fetch(item.pull_request.url, {
            headers: {
              Accept: 'application/vnd.github+json',
              'User-Agent': 'code-with-rahul',
            },
            signal: AbortSignal.timeout(6000),
          });
          if (detailRes.ok) {
            const detail = (await detailRes.json()) as {
              additions?: number;
              deletions?: number;
            };
            additions = detail.additions ?? 0;
            deletions = detail.deletions ?? 0;
          }
        } catch {
          // Ignore detail fetch failure (e.g., rate limit) and keep 0/0 diff
        }
      }

      return {
        title: item.title,
        url: item.html_url,
        createdAt: item.created_at,
        mergedAt: item.pull_request?.merged_at || undefined,
        closedAt: item.closed_at || undefined,
        additions,
        deletions,
        repository: {
          nameWithOwner: extractRepoNameWithOwner(item.repository_url),
          isPrivate: false,
        },
      };
    }),
  );

  return {
    totalCount: data.total_count ?? nodes.length,
    nodes,
  };
};

const fetchPullRequestsViaRest = async (): Promise<PullRequestsResponse> => {
  const [merged, open, closed] = await Promise.all([
    fetchSearchBucket('is:merged', 'merged'),
    fetchSearchBucket('is:open', 'open'),
    fetchSearchBucket('is:closed is:unmerged', 'closed'),
  ]);

  return {
    user: {
      merged,
      open,
      closed,
    },
  };
};

export const getPullRequests = async (forceRefresh = false): Promise<PullRequestsResponse> => {
  if (!forceRefresh && cachedPRs && Date.now() < cachedPRs.expiresAt) {
    return cachedPRs.data;
  }

  const token = process.env.GITHUB_TOKEN || process.env.VITE_GITHUB_TOKEN;
  let result: PullRequestsResponse;

  if (token) {
    try {
      result = await fetchPullRequestsViaGraphQL(token);
    } catch (graphqlError) {
      console.warn('GitHub GraphQL PR fetch failed, falling back to REST API:', graphqlError);
      result = await fetchPullRequestsViaRest();
    }
  } else {
    result = await fetchPullRequestsViaRest();
  }

  cachedPRs = {
    data: result,
    expiresAt: Date.now() + PR_CACHE_TTL_MS,
  };

  return result;
};

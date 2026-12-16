import {
  getContributionCalendar,
  isSupportedContributionYear,
} from '../src/lib/githubContributions.js';
import { getPullRequests } from '../src/lib/githubPullRequests.js';
import {
  type ApiRequest,
  type ApiResponse,
  getClientIp,
  isRateLimited,
  parseRequestQuery,
} from './_utils.js';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(204).json({});
  }

  if (req.method !== 'GET') {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const ip = getClientIp(req);
  if (isRateLimited(`github:${ip}`, 60, 60 * 1000)) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  const query = parseRequestQuery(req);
  const type = query.type;
  const year = query.year;
  const forceRefresh = query.refresh === 'true';

  if (type === 'prs') {
    try {
      const prs = await getPullRequests(forceRefresh);
      res.setHeader(
        'Cache-Control',
        forceRefresh
          ? 'no-store'
          : 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
      );
      return res.status(200).json(prs);
    } catch (error) {
      console.error('GitHub PR API Error:', error);
      res.setHeader('Cache-Control', 'no-store');
      return res.status(502).json({ error: 'Failed to fetch GitHub pull requests' });
    }
  }

  if (!year || (year !== 'Default' && !isSupportedContributionYear(year))) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(400).json({ error: 'Invalid contribution period' });
  }

  try {
    const calendar = await getContributionCalendar(year);
    res.setHeader(
      'Cache-Control',
      forceRefresh
        ? 'no-store'
        : 'public, max-age=0, s-maxage=300, stale-while-revalidate=300',
    );
    return res.status(200).json(calendar);
  } catch (error) {
    console.error('GitHub contribution calendar request failed:', error);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'GitHub contribution activity is unavailable' });
  }
}

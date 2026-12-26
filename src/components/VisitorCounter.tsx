import { useEffect, useState } from 'react';
import { commentService } from '../lib/supabase';

const SESSION_KEY = 'site_visited_session';
let pendingVisitRequest: Promise<number> | null = null;

function resolveSiteVisitors(): Promise<number> {
  if (pendingVisitRequest) return pendingVisitRequest;

  const hasVisited = sessionStorage.getItem(SESSION_KEY) === 'true';
  if (!hasVisited) {
    sessionStorage.setItem(SESSION_KEY, 'true');
  }

  pendingVisitRequest = (
    hasVisited
      ? commentService.getSiteViews('main-site')
      : commentService.incrementSiteViews('main-site')
  ).finally(() => {
    pendingVisitRequest = null;
  });

  return pendingVisitRequest;
}

const LAST_UPDATED_LABEL =
  typeof __LAST_UPDATED__ === 'string' && __LAST_UPDATED__.length > 0
    ? __LAST_UPDATED__
    : '22 Dec 2026';

const VisitorCounter = ({ className = '' }: { className?: string }) => {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;

    resolveSiteVisitors()
      .then((views) => {
        if (isMounted && typeof views === 'number') {
          setCount(views);
        }
      })
      .catch((error) => {
        console.warn('Error handling visitor count:', error);
      });

    const unsubscribe = commentService.subscribeToSiteViews('main-site', (newCount) => {
      if (isMounted) {
        setCount(newCount);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  return (
    <div
      className={`flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1 text-xs sm:text-[13px] font-hanken text-muted-foreground select-none ${className}`}
    >
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="w-2 h-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.5)] shrink-0"
        />
        {count === null ? (
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-3 w-10 rounded bg-muted/80 animate-pulse motion-reduce:animate-none"
            />
            <span>visitors</span>
          </span>
        ) : (
          <span className="tabular-nums text-muted-foreground/85">
            {count.toLocaleString()} {count === 1 ? 'visitor' : 'visitors'}
          </span>
        )}
      </span>

      <span className="text-muted-foreground/85">
        Last updated &middot; {LAST_UPDATED_LABEL}
      </span>
    </div>
  );
};

export default VisitorCounter;

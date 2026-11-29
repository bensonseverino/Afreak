import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import { isRemovedPath } from '../../lib/homeData';

const STORAGE_KEY = 'afreak.announcement.dismissedUntil';
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

function dismissed() {
  try {
    const until = Number(window.localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(until) && until > Date.now();
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now() + SEVEN_DAYS));
  } catch {
    /* private browsing — dismissal simply lasts for this page view */
  }
}

/** Announcement bar (§4.1). Hidden when inactive, empty, or dismissed for 7 days. */
export default function AnnouncementBar({ announcement }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    setHidden(dismissed());
  }, []);

  const active = announcement?.active !== false && Boolean(announcement?.text);
  const linkUrl = announcement?.linkUrl;
  const hasLink = Boolean(linkUrl) && !isRemovedPath(linkUrl);
  const content = (
    <>
      <span className="text-center">{announcement?.text}</span>
      {announcement?.badge && (
        <span className="ml-2 shrink-0 rounded-pill bg-paper/15 px-2 py-0.5 text-[11px] font-medium">
          {announcement.badge}
        </span>
      )}
      {announcement?.linkLabel && hasLink && (
        <span className="ml-2 shrink-0 underline underline-offset-2">{announcement.linkLabel}</span>
      )}
    </>
  );

  if (!active || hidden) return null;

  const inner = (
    <div className="mx-auto flex min-h-9 max-w-content items-center justify-center px-10 py-2 text-[12px] font-medium text-paper sm:text-[13px]">
      {content}
    </div>
  );

  return (
    <div className="relative bg-ink on-dark">
      {hasLink && !announcement?.linkLabel ? (
        /^https?:\/\//i.test(linkUrl) ? (
          <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="block hover:bg-ink/90">
            {inner}
          </a>
        ) : (
          <Link to={linkUrl} className="block hover:bg-ink/90">
            {inner}
          </Link>
        )
      ) : (
        inner
      )}
      <button
        type="button"
        onClick={() => {
          rememberDismissal();
          setHidden(true);
          window.dispatchEvent(new Event('afreak:announcement-dismissed'));
        }}
        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-pill text-paper/70 hover:bg-paper/10 hover:text-paper"
        aria-label="Dismiss announcement"
      >
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}

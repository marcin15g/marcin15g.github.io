"use client";

import { useEffect } from "react";

// A bookmarked digest can move to another page as new days are published.
export function DateBookmark({ dates, pageSize }: { dates: string[]; pageSize: number }) {
  useEffect(() => {
    const date = location.hash.slice(1);
    if (!date || document.getElementById(date)) return;
    const index = dates.indexOf(date);
    if (index < 0) return;
    const page = Math.floor(index / pageSize) + 1;
    location.replace((page === 1 ? "/news/" : `/news/page/${page}/`) + location.hash);
  }, [dates, pageSize]);

  return null;
}

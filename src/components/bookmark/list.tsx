"use client";

import Link from "next/link";
import DeleteConfirmation from "./delete-confirmation";

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  user_id: string;
  created_at: string;
}

export default function BookmarkList({
  bookmarks,
  loading,
}: {
  bookmarks: Bookmark[];
  loading: boolean;
}) {

  if (loading) {
    return (
      <div className="text-center text-muted-foreground py-12">
        Loading bookmarks...
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-12">
        No bookmarks yet. Add your first bookmark!
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {bookmarks.map((bookmark) => (
        <div
          key={bookmark.id}
          className="group flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-accent/50"
        >
          <div className="min-w-0 flex-1">
            <p className="font-medium truncate">{bookmark.title}</p>
            <Link
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:underline truncate block"
            >
              {bookmark.url}
            </Link>
          </div>
          <div className="ml-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <DeleteConfirmation bookmarkId={bookmark.id} />
          </div>
        </div>
      ))}
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import Logout from "@/components/auth/logout";
import BookmarkForm from "./form";
import BookmarkList, { type Bookmark } from "./list";

export default function DashboardContent({ userId }: { userId: string }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      const { data } = await supabase
        .from("bookmarks")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (data) setBookmarks(data);
      setLoading(false);
    };

    fetchBookmarks();

    const channel = supabase
      .channel("bookmarks-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          setBookmarks((prev) => {
            if (prev.some((b) => b.id === (payload.new as Bookmark).id)) {
              return prev;
            }
            return [payload.new as Bookmark, ...prev];
          });
        },
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "bookmarks",
        },
        (payload) => {
          setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id));
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  return (
    <div className="min-h-dvh w-full max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Bookmarks</h1>
        <div className="flex items-center gap-2">
          <BookmarkForm userId={userId} />
          <Logout />
        </div>
      </div>
      <BookmarkList bookmarks={bookmarks} loading={loading} />
    </div>
  );
}

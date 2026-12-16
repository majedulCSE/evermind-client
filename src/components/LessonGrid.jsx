"use client";

import LessonCard from "@/components/LessonCard";
import { LessonCardSkeleton, EmptyState, ErrorBox } from "@/components/ui/kit";

// one place for loading skeletons, errors, empty state and the card grid
export default function LessonGrid({ state, emptyTitle = "No lessons found", emptyText, cols = "sm:grid-cols-2 lg:grid-cols-3", skeletons = 6, getItems = (d) => d }) {
  const { data, loading, error, reload } = state;
  if (error) return <ErrorBox message={error.message} onRetry={reload} />;
  if (loading) return <div className={`grid gap-6 ${cols}`}>{Array.from({ length: skeletons }).map((_, i) => <LessonCardSkeleton key={i} />)}</div>;
  const items = getItems(data) || [];
  if (!items.length) return <EmptyState title={emptyTitle} text={emptyText} />;
  return <div className={`grid gap-6 ${cols}`}>{items.map((l) => <LessonCard key={l._id} lesson={l} />)}</div>;
}

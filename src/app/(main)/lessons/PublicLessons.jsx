"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { CATEGORIES, TONES, SORT_OPTIONS } from "@/lib/constants";
import LessonGrid from "@/components/LessonGrid";
import { Pagination } from "@/components/ui/kit";

const LIMIT = 9;

export default function PublicLessons() {
  const params = useSearchParams();
  const { user, isPremium } = useAuth();
  const [input, setInput] = useState(params.get("search") || "");
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "");
  const [tone, setTone] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  // wait until the person stops typing, then ask the server
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(input.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [input]);

  // search, filters, sorting and pagination all run on the server
  const state = useAsync(
    () => api("/lessons", { auth: "optional", query: { search, category, tone, sort, page, limit: LIMIT } }),
    [search, category, tone, sort, page, user?.email ?? "", isPremium]
  );
  const { data, loading } = state;

  const hasFilters = search || category || tone;
  const clear = () => {
    setInput("");
    setSearch("");
    setCategory("");
    setTone("");
    setSort("newest");
    setPage(1);
  };
  const pick = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Public lessons</h1>
        <p className="mt-2 text-sm text-muted">Honest stories from people who learned something the hard way.</p>
      </div>

      <div className="card mb-8 grid gap-3 p-4 sm:p-5 md:grid-cols-2 lg:grid-cols-[1fr_190px_170px_150px]">
        <div className="relative md:col-span-2 lg:col-span-1">
          <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input className="input !pl-10" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search by title or keyword..." aria-label="Search lessons" />
        </div>
        <select className="input" value={category} onChange={pick(setCategory)} aria-label="Category">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input" value={tone} onChange={pick(setTone)} aria-label="Emotional tone">
          <option value="">All tones</option>
          {TONES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="input" value={sort} onChange={pick(setSort)} aria-label="Sort by">
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="mb-4 flex items-center justify-between text-sm text-muted">
        <span aria-live="polite">{loading ? "Loading..." : `${data?.total ?? 0} lesson${data?.total === 1 ? "" : "s"} found`}</span>
        {hasFilters && <button onClick={clear} className="inline-flex items-center gap-1 font-bold text-accent hover:underline"><X size={14} /> Clear filters</button>}
      </div>

      <LessonGrid state={state} getItems={(d) => d?.items} emptyTitle="No lessons match your search" emptyText="Try different words or clear the filters." />
      {data && <Pagination page={data.page} pages={data.pages} onChange={(n) => { setPage(n); window.scrollTo({ top: 0, behavior: "smooth" }); }} />}
    </div>
  );
}

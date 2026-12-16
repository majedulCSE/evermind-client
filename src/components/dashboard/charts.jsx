"use client";

import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { shortDay } from "@/lib/utils";

const AXIS = "#8c96b0";
const GRID = "rgba(140,150,176,0.25)";
const tip = { background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 12, color: "var(--ink)", fontSize: 12 };

export function ChartCard({ title, children, subtitle }) {
  return (
    <div className="card p-5">
      <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted">{title}</h3>
      {subtitle && <p className="mb-3 text-xs text-muted">{subtitle}</p>}
      <div className="mt-3 h-64">{children}</div>
    </div>
  );
}

export function BarsChart({ data, xKey, yKey, name, color = "#d6432a" }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tickFormatter={shortDay} tick={{ fill: AXIS, fontSize: 11 }} stroke={GRID} />
        <YAxis allowDecimals={false} tick={{ fill: AXIS, fontSize: 11 }} stroke={GRID} />
        <Tooltip contentStyle={tip} labelFormatter={shortDay} cursor={{ fill: "rgba(214,67,42,0.08)" }} />
        <Bar dataKey={yKey} name={name} fill={color} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function LinesChart({ data, xKey, yKey, name, color = "#d6432a" }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tickFormatter={shortDay} tick={{ fill: AXIS, fontSize: 11 }} stroke={GRID} />
        <YAxis allowDecimals={false} tick={{ fill: AXIS, fontSize: 11 }} stroke={GRID} />
        <Tooltip contentStyle={tip} labelFormatter={shortDay} />
        <Line type="monotone" dataKey={yKey} name={name} stroke={color} strokeWidth={3} dot={{ r: 3, fill: color }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

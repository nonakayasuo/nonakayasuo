// GitHub のデータから作る 3 枚: 記録（stats）・よく書く言語（langs）・活動（activity）
import type { Day, Stats } from "./github.ts";
import { esc, fmt, fontBody, fontDisplay, frame, type Lang, type Palette } from "./theme.ts";

const t = {
  ja: {
    statsTitle: "GitHub の記録",
    stars: "スター",
    repos: "リポジトリ",
    commits: "この 1 年のコミット",
    prs: "プルリクエスト",
    issues: "Issue",
    all: "これまでの貢献",
    langsTitle: "よく書く言語",
    activityTitle: "この 1 年の活動",
    current: "今の連続",
    longest: "最長の連続",
    year: "この 1 年",
    weeks: "週",
    average: "週の平均",
    month: (m: number) => `${m + 1}月`,
  },
  en: {
    statsTitle: "GitHub Stats",
    stars: "Stars",
    repos: "Repositories",
    commits: "Commits (1 yr)",
    prs: "Pull requests",
    issues: "Issues",
    all: "All contributions",
    langsTitle: "Top Languages",
    activityTitle: "Activity (past year)",
    current: "Current streak",
    longest: "Longest streak",
    year: "Past year",
    weeks: "wk",
    average: "weekly avg",
    month: (m: number) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m]!,
  },
} as const;

const label = (x: number, y: number, s: string, p: Palette, anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="${fontBody}" font-size="12" fill="${p.inkSoft}" letter-spacing="0.03em" text-anchor="${anchor}">${esc(s)}</text>`;

const num = (x: number, y: number, s: string, p: Palette, size = 28, fill = p.ink, anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="${fontDisplay}" font-size="${size}" font-weight="600" fill="${fill}" text-anchor="${anchor}" style="font-variant-numeric: tabular-nums">${esc(s)}</text>`;

export function statsCard(s: Stats, lang: Lang, p: Palette) {
  const L = t[lang];
  const w = 440;
  const h = 210;
  const cells: [string, number][] = [
    [L.stars, s.stars],
    [L.repos, s.repos],
    [L.commits, s.commitsYear],
    [L.prs, s.prs],
    [L.issues, s.issues],
    [L.all, s.contributionsAll],
  ];
  const colW = (w - 48) / 3;
  const body = cells
    .map(([name, v], i) => {
      const x = 24 + (i % 3) * colW;
      const y = 88 + Math.floor(i / 3) * 62;
      return label(x, y, name, p) + num(x, y + 30, fmt(v), p);
    })
    .join("");
  const mid = `<rect x="24" y="132" width="${w - 48}" height="1" fill="${p.rule}"/>`;
  return frame({ w, h, p, title: L.statsTitle, label: `${L.statsTitle}: ${cells.map(([n, v]) => `${n} ${v}`).join(", ")}`, body: mid + body });
}

export function langsCard(s: Stats, lang: Lang, p: Palette, count = 8) {
  const L = t[lang];
  const w = 440;
  const h = 210;
  const head = s.languages.slice(0, count);
  const headTotal = head.reduce((a, l) => a + l.size, 0) || 1;
  // 0.1% に満たない言語は出さない
  const top = head.filter((l) => l.size / headTotal >= 0.001);
  const total = top.reduce((a, l) => a + l.size, 0) || 1;
  // 1 位だけ朱、残りは墨の濃淡
  const fills = top.map((_, i) => (i === 0 ? p.shu : p.ink));
  const opac = top.map((_, i) => (i === 0 ? 1 : Math.max(0.2, 0.85 - (i - 1) * 0.11)));
  const barW = w - 48;
  let x = 24;
  const bar = top
    .map((l, i) => {
      const bw = (l.size / total) * barW;
      const r = `<rect x="${x.toFixed(2)}" y="72" width="${Math.max(bw - 1.5, 0.5).toFixed(2)}" height="10" fill="${fills[i]}" fill-opacity="${opac[i]}"/>`;
      x += bw;
      return r;
    })
    .join("");
  const colW = barW / 2;
  const list = top
    .map((l, i) => {
      const cx = 24 + Math.floor(i / 4) * colW;
      const cy = 112 + (i % 4) * 24;
      const pct = `${((l.size / total) * 100).toFixed(1)}%`;
      return (
        `<rect x="${cx}" y="${cy - 9}" width="9" height="9" fill="${fills[i]}" fill-opacity="${opac[i]}"/>` +
        `<text x="${cx + 16}" y="${cy}" font-family="${fontBody}" font-size="13" fill="${p.ink}">${esc(l.name)}</text>` +
        `<text x="${cx + colW - 20}" y="${cy}" font-family="${fontDisplay}" font-size="13" fill="${p.inkSoft}" text-anchor="end" style="font-variant-numeric: tabular-nums">${pct}</text>`
      );
    })
    .join("");
  const aria = `${L.langsTitle}: ${top.map((l) => `${l.name} ${((l.size / total) * 100).toFixed(1)}%`).join(", ")}`;
  return frame({ w, h, p, title: L.langsTitle, label: aria, body: bar + list });
}

// 日曜はじまりの週にまとめる（GitHub の草と同じ区切り）
export function weekly(days: Day[]) {
  const weeks = new Map<string, number>();
  for (const d of days) {
    const dt = new Date(`${d.date}T00:00:00Z`);
    dt.setUTCDate(dt.getUTCDate() - dt.getUTCDay());
    const key = dt.toISOString().slice(0, 10);
    weeks.set(key, (weeks.get(key) ?? 0) + d.count);
  }
  // 抜けている週を 0 で埋める
  const keys = [...weeks.keys()].sort();
  const out: { week: string; count: number }[] = [];
  if (!keys.length) return out;
  const cur = new Date(`${keys[0]}T00:00:00Z`);
  const end = new Date(`${keys[keys.length - 1]}T00:00:00Z`);
  while (cur <= end) {
    const k = cur.toISOString().slice(0, 10);
    out.push({ week: k, count: weeks.get(k) ?? 0 });
    cur.setUTCDate(cur.getUTCDate() + 7);
  }
  return out;
}

export function streaks(weeks: { count: number }[]) {
  let longest = 0;
  let run = 0;
  for (const w of weeks) {
    run = w.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // 今週がまだ 0 でも、先週まで続いていれば途切れたことにしない
  let i = weeks.length - 1;
  if (i >= 0 && weeks[i]!.count === 0) i--;
  let current = 0;
  for (; i >= 0 && weeks[i]!.count > 0; i--) current++;
  return { current, longest };
}

export function activityCard(s: Stats, lang: Lang, p: Palette) {
  const L = t[lang];
  const w = 900;
  const h = 260;
  const all = weekly(s.days);
  const { current, longest } = streaks(all);
  const recent = all.slice(-52);

  // 左の列: 数字 3 つ
  const nums = [
    [L.current, `${current}`, L.weeks],
    [L.longest, `${longest}`, L.weeks],
    [L.year, fmt(s.contributionsYear), ""],
  ]
    .map(([name, v, unit], i) => {
      const y = 92 + i * 56;
      const unitText = unit
        ? `<tspan font-family="${fontBody}" font-size="13" font-weight="400" fill="${p.inkSoft}" dx="4">${esc(unit)}</tspan>`
        : "";
      return (
        label(24, y, name!, p) +
        `<text x="24" y="${y + 30}" font-family="${fontDisplay}" font-size="28" font-weight="600" fill="${p.ink}" style="font-variant-numeric: tabular-nums">${esc(v!)}${unitText}</text>`
      );
    })
    .join("");
  const divider = `<rect x="214" y="76" width="1" height="${h - 100}" fill="${p.rule}"/>`;

  // 右: 週ごとの棒
  const gx = 240;
  const gw = w - 24 - gx;
  const gTop = 82;
  const gBottom = 214;
  // 1 週だけ突出しても他の週が潰れないよう、高さは平方根で取る
  const max = Math.sqrt(Math.max(1, ...recent.map((r) => r.count)));
  const hOf = (v: number) => (Math.sqrt(v) / max) * (gBottom - gTop);
  const step = gw / Math.max(recent.length, 1);
  const bars = recent
    .map((r, i) => {
      const bh = hOf(r.count);
      return `<rect x="${(gx + i * step + 1).toFixed(2)}" y="${(gBottom - bh).toFixed(2)}" width="${Math.max(step - 3, 1).toFixed(2)}" height="${bh.toFixed(2)}" fill="${p.ink}" fill-opacity="0.82"><title>${r.week}: ${r.count}</title></rect>`;
    })
    .join("");
  const base = `<rect x="${gx}" y="${gBottom}" width="${gw}" height="1" fill="${p.ink}"/>`;

  // 平均の線だけ朱
  const avg = recent.reduce((a, r) => a + r.count, 0) / Math.max(recent.length, 1);
  const ay = gBottom - hOf(avg);
  const avgLine =
    `<line x1="${gx}" x2="${gx + gw}" y1="${ay.toFixed(2)}" y2="${ay.toFixed(2)}" stroke="${p.shu}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    // 凡例は題の行の右に置き、棒と重ならないようにする
    `<line x1="${w - 24 - (lang === "ja" ? 104 : 112)}" x2="${w - 24 - (lang === "ja" ? 84 : 92)}" y1="49" y2="49" stroke="${p.shu}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<text x="${w - 24}" y="53" font-family="${fontBody}" font-size="12" fill="${p.shu}" text-anchor="end">${esc(L.average)} ${avg.toFixed(1)}</text>`;

  // 月の目盛り
  const monthOf = (week: string) => {
    const d = new Date(`${week}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 6); // 週の終わりの月で数える
    return d.getUTCMonth();
  };
  const lastMonth = recent.length ? monthOf(recent[recent.length - 1]!.week) : -1;
  let prevMonth = recent.length ? monthOf(recent[0]!.week) : -1; // 左端の途中の月（去年の同じ月）は書かない
  if (prevMonth !== lastMonth) prevMonth = -1;
  let prevX = -Infinity;
  const months = recent
    .map((r, i) => {
      const m = monthOf(r.week);
      if (m === prevMonth) return "";
      prevMonth = m;
      const x = gx + i * step;
      if (x - prevX < 36 || x > gx + gw - 20) return "";
      prevX = x;
      return label(x, gBottom + 20, L.month(m), p);
    })
    .join("");

  const aria = `${L.activityTitle}: ${L.current} ${current} ${L.weeks}, ${L.longest} ${longest} ${L.weeks}, ${L.year} ${s.contributionsYear}`;
  return frame({ w, h, p, title: L.activityTitle, label: aria, body: nums + divider + bars + base + avgLine + months });
}

// データを使わない 2 枚: スキルのアイコン（skills）と、打ち込まれていく挨拶（typing）
import * as si from "simple-icons";
import { esc, fontBody, fontDisplay, fontMono, frame, type Lang, type Palette } from "./theme.ts";

type Item = { slug?: string; name: string | Record<Lang, string>; short?: string };
const nameOf = (it: Item, lang: Lang) => (typeof it.name === "string" ? it.name : it.name[lang]);
type Group = { ja: string; en: string; items: Item[] };

// slug は simple-icons の名前。simple-icons にないもの（ブランドの都合で外されたもの）は short を丸に入れて描く
export const groups: Group[] = [
  {
    ja: "言語",
    en: "Languages",
    items: [
      { slug: "python", name: "Python" },
      { slug: "typescript", name: "TypeScript" },
      { slug: "javascript", name: "JavaScript" },
      { slug: "dart", name: "Dart" },
      { slug: "php", name: "PHP" },
      { slug: "ruby", name: "Ruby" },
      { slug: "go", name: "Go" },
    ],
  },
  {
    ja: "フロントエンド",
    en: "Frontend",
    items: [
      { slug: "react", name: "React" },
      { slug: "nextdotjs", name: "Next.js" },
      { slug: "vuedotjs", name: "Vue" },
      { slug: "nuxt", name: "Nuxt" },
      { slug: "html5", name: "HTML" },
      { slug: "css", name: "CSS" },
      { slug: "sass", name: "Sass" },
      { slug: "tailwindcss", name: "Tailwind" },
      { slug: "angular", name: "Angular" },
      { slug: "astro", name: "Astro" },
      { slug: "flutter", name: "Flutter" },
    ],
  },
  {
    ja: "バックエンド",
    en: "Backend",
    items: [
      { slug: "fastapi", name: "FastAPI" },
      { slug: "flask", name: "Flask" },
      { slug: "rubyonrails", name: "Rails" },
      { slug: "laravel", name: "Laravel" },
      { slug: "graphql", name: "GraphQL" },
      { slug: "prisma", name: "Prisma" },
      { slug: "bun", name: "Bun" },
    ],
  },
  {
    ja: "クラウドとインフラ",
    en: "Cloud & Infra",
    items: [
      { name: "AWS", short: "AWS" },
      { slug: "googlecloud", name: "Google Cloud" },
      { slug: "docker", name: "Docker" },
      { slug: "kubernetes", name: "Kubernetes" },
      { slug: "terraform", name: "Terraform" },
      { name: "Azure", short: "Az" },
    ],
  },
  {
    ja: "データベース",
    en: "Databases",
    items: [
      { slug: "mysql", name: "MySQL" },
      { slug: "postgresql", name: "PostgreSQL" },
      { slug: "firebase", name: "Firebase" },
      { name: "DynamoDB", short: "DDB" },
    ],
  },
  {
    ja: "開発ツール",
    en: "Tools",
    items: [
      { slug: "git", name: "Git" },
      { slug: "github", name: "GitHub" },
      { slug: "gitlab", name: "GitLab" },
      { slug: "githubactions", name: "Actions" },
      { slug: "figma", name: "Figma" },
      { slug: "notion", name: "Notion" },
      { slug: "redmine", name: "Redmine" },
      { slug: "sentry", name: "Sentry" },
      { slug: "datadog", name: "Datadog" },
      { slug: "pytest", name: "Pytest" },
    ],
  },
  {
    ja: "AI",
    en: "AI",
    items: [
      { slug: "langchain", name: "LangChain" },
      { slug: "langgraph", name: "LangGraph" },
      { name: "LangSmith", short: "LS" },
      { name: "OpenAI API", short: "AI" },
      { name: "Azure OpenAI", short: "Az" },
      { slug: "claude", name: "Claude Code" },
      { slug: "modelcontextprotocol", name: "MCP" },
      { slug: "cursor", name: "Cursor" },
      { slug: "githubcopilot", name: "GitHub Copilot" },
      { name: "Codex", short: "Cx" },
      { name: "MS Copilot", short: "MC" },
    ],
  },
  {
    // 役割（ソフトスキル）はブランドのアイコンがないので、丸に一字（家紋のような二重の輪）で描く
    ja: "役割",
    en: "Roles",
    items: [
      { name: { ja: "PM", en: "Project Mgmt" }, short: "管" },
      { name: { ja: "テックリード", en: "Tech Lead" }, short: "導" },
      { name: { ja: "要件定義", en: "Requirements" }, short: "要" },
      { name: { ja: "スクラム", en: "Scrum" }, short: "組" },
      { name: { ja: "講師", en: "Instructor" }, short: "講" },
      { name: { ja: "メンター", en: "Mentor" }, short: "伴" },
    ],
  },
];

const icons = new Map<string, { path: string }>(
  Object.values(si)
    .filter((x): x is si.SimpleIcon => typeof x === "object" && x !== null && "slug" in x)
    .map((x) => [x.slug, x]),
);

function icon(item: Item, cx: number, cy: number, size: number, p: Palette) {
  const found = item.slug ? icons.get(item.slug) : undefined;
  if (item.slug && !found) throw new Error(`simple-icons に ${item.slug} がない`);
  if (found) {
    const s = size / 24;
    return `<path transform="translate(${cx - size / 2} ${cy - size / 2}) scale(${s})" d="${found.path}" fill="${p.ink}"/>`;
  }
  // 丸に字: 外の輪と内の細い輪の二重
  const r = size / 2;
  const short = item.short ?? "";
  const fs = /^[\u3000-\u9fff]$/.test(short) ? 11.5 : short.length >= 3 ? 10 : 13;
  return (
    `<circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="none" stroke="${p.ink}" stroke-width="2"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r - 4.5}" fill="none" stroke="${p.ink}" stroke-width="0.8"/>` +
    `<text x="${cx}" y="${cy + fs * 0.36}" font-family="${fontDisplay}" font-size="${fs}" font-weight="700" fill="${p.ink}" text-anchor="middle">${esc(item.short ?? "")}</text>`
  );
}

export function skillsCard(lang: Lang, p: Palette) {
  const w = 900;
  const rowH = 80;
  const top = 32; // README の見出し「スキル」と重ならないよう、題は書かない
  const labelW = 176;
  const colW = (w - 48 - labelW) / 8;
  // 1 行に 8 個まで。多い欄は次の行に折り返す
  const perRow = 8;
  const rowsOf = (g: Group) => Math.ceil(g.items.length / perRow);
  const h = top + groups.reduce((a, g) => a + rowsOf(g) * rowH, 0) + 8;
  let y = top;
  const body = groups
    .map((g, gi) => {
      const gy = y;
      y += rowsOf(g) * rowH;
      const rule = gi > 0 ? `<rect x="24" y="${gy}" width="${w - 48}" height="1" fill="${p.rule}"/>` : "";
      const head = `<text x="24" y="${gy + rowH / 2 + 5}" font-family="${fontDisplay}" font-size="15" font-weight="600" fill="${p.ink}" letter-spacing="0.04em">${esc(g[lang])}</text>`;
      const items = g.items
        .map((it, i) => {
          const cx = 24 + labelW + colW * (i % perRow) + colW / 2;
          const ry = gy + Math.floor(i / perRow) * rowH;
          return (
            icon(it, cx, ry + 30, 28, p) +
            `<text x="${cx}" y="${ry + 64}" font-family="${fontBody}" font-size="11" fill="${p.inkSoft}" text-anchor="middle">${esc(nameOf(it, lang))}</text>`
          );
        })
        .join("");
      return rule + head + items;
    })
    .join("");
  const title = lang === "ja" ? "スキル" : "Skills";
  const aria = `${title}: ${groups.map((g) => `${g[lang]} — ${g.items.map((i) => nameOf(i, lang)).join(", ")}`).join("; ")}`;
  return frame({ w, h, p, title: "", label: aria, body });
}

// 打ち込まれていく挨拶。等幅で字の幅を決め打ちし（textLength で合わせる）、切り抜きの幅を 1 字ずつ広げる
export function typingCard(lines: string[], p: Palette) {
  const w = 640;
  const h = 64;
  const size = 28;
  const cw = size * 0.6;
  const typeMs = 90;
  const holdMs = 1800;
  const eraseMs = 35;
  const gapMs = 400;

  type Seg = { start: number; points: [number, number][] }; // [ms, 見えている字数]
  let tms = 0;
  const segs: Seg[] = lines.map((line) => {
    const n = [...line].length;
    const start = tms;
    const points: [number, number][] = [];
    for (let k = 1; k <= n; k++) points.push([start + k * typeMs, k]);
    const typed = start + n * typeMs;
    for (let k = 1; k <= n; k++) points.push([typed + holdMs + k * eraseMs, n - k]);
    tms = typed + holdMs + n * eraseMs + gapMs;
    return { start, points };
  });
  const total = tms;
  const kt = (ms: number) => (ms / total).toFixed(6);

  const x0 = lines.map((l) => (w - [...l].length * cw) / 2);
  const baseline = h / 2 + size * 0.35;

  const defs: string[] = [];
  const texts: string[] = [];
  const cursorTimes: string[] = ["0"];
  const cursorX: string[] = [x0[0]!.toFixed(2)];

  lines.forEach((line, i) => {
    const n = [...line].length;
    const times = ["0", ...segs[i]!.points.map(([ms]) => kt(ms))];
    const widths = ["0", ...segs[i]!.points.map(([, k]) => (k * cw).toFixed(2))];
    defs.push(
      `<clipPath id="c${i}"><rect x="${x0[i]!.toFixed(2)}" y="0" width="0" height="${h}">` +
        `<animate attributeName="width" dur="${total}ms" repeatCount="indefinite" calcMode="discrete" keyTimes="${times.join(";")}" values="${widths.join(";")}"/>` +
        `</rect></clipPath>`,
    );
    texts.push(
      `<text x="${x0[i]!.toFixed(2)}" y="${baseline.toFixed(2)}" textLength="${(n * cw).toFixed(2)}" lengthAdjust="spacingAndGlyphs" font-family="${fontMono}" font-size="${size}" fill="${p.ink}" clip-path="url(#c${i})" xml:space="preserve">${esc(line)}</text>`,
    );
    if (i > 0) {
      cursorTimes.push(kt(segs[i]!.start));
      cursorX.push(x0[i]!.toFixed(2));
    }
    for (const [ms, k] of segs[i]!.points) {
      cursorTimes.push(kt(ms));
      cursorX.push((x0[i]! + k * cw).toFixed(2));
    }
  });

  const cursor =
    `<rect x="${x0[0]!.toFixed(2)}" y="${(h / 2 - size * 0.55).toFixed(2)}" width="2" height="${(size * 1.1).toFixed(2)}" fill="${p.ink}">` +
    `<animate attributeName="x" dur="${total}ms" repeatCount="indefinite" calcMode="discrete" keyTimes="${cursorTimes.join(";")}" values="${cursorX.join(";")}"/>` +
    `<animate attributeName="opacity" dur="1s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;0.5" values="1;0"/>` +
    `</rect>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(lines.join(" / "))}">
<title>${esc(lines.join(" / "))}</title>
<defs>${defs.join("")}</defs>
${texts.join("\n")}
${cursor}
</svg>
`;
}

// 上下の帯。サイトと同じく、上は子持ち罫だけ、下は青海波の帯を子持ち罫と細い罫で挟む。
// どちらも太いほうの罫を本文に向ける
const seigaihaStroke = { light: "#cfc6b3", dark: "#3d3934" } as const;

export function bandCard(kind: "header" | "footer", mode: "light" | "dark", p: Palette) {
  const w = 900;
  if (kind === "header") {
    const h = 14;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="presentation">
<rect width="${w}" height="${h}" fill="${p.paper}"/>
<rect y="${h - 6}" width="${w}" height="1" fill="${p.ink}"/>
<rect y="${h - 3}" width="${w}" height="3" fill="${p.ink}"/>
</svg>
`;
  }
  const h = 40;
  const top = 6; // 太 3px＋アキ 2px＋細 1px
  const band = h - top - 1;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="presentation">
<defs>
<g id="s"><circle r="19.5" fill="${p.paper}"/><circle r="14.5"/><circle r="9.5"/><circle r="4.5"/></g>
<pattern id="seigaiha" width="40" height="20" patternUnits="userSpaceOnUse" y="${top}">
<g fill="none" stroke="${seigaihaStroke[mode]}" stroke-width="1">
<use href="#s" x="20" y="-10"/><use href="#s" x="0" y="0"/><use href="#s" x="40" y="0"/><use href="#s" x="20" y="10"/><use href="#s" x="0" y="20"/><use href="#s" x="40" y="20"/><use href="#s" x="20" y="30"/>
</g>
</pattern>
</defs>
<rect width="${w}" height="${h}" fill="${p.paper}"/>
<rect y="${top}" width="${w}" height="${band}" fill="url(#seigaiha)"/>
<rect y="0" width="${w}" height="3" fill="${p.ink}"/>
<rect y="5" width="${w}" height="1" fill="${p.ink}"/>
<rect y="${h - 1}" width="${w}" height="1" fill="${p.ink}"/>
</svg>
`;
}

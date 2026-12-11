// 紙と墨（nonakayasuo.com の DESIGN.md）の色と書体を README のカードに持ち込む。
// 朱は「目を向けさせたい 1 か所」だけに使い、ほかは墨の濃淡で描く。

export type Mode = "light" | "dark";
export type Lang = "ja" | "en";

export type Palette = {
  paper: string;
  ink: string;
  inkSoft: string;
  rule: string;
  shu: string;
};

export const palettes: Record<Mode, Palette> = {
  light: {
    paper: "#f4efe4",
    ink: "#1a1a1a",
    inkSoft: "#55504a",
    rule: "rgba(26,26,26,0.18)",
    shu: "#b7282e",
  },
  dark: {
    paper: "#161513",
    ink: "#ece6da",
    inkSoft: "#bdb6a9",
    rule: "rgba(236,230,218,0.18)",
    shu: "#e0605a",
  },
};

// Web フォントは読み込まず、見る人の端末の書体を使う
export const fontDisplay =
  "'Hiragino Mincho ProN','Hiragino Mincho Pro','Yu Mincho','YuMincho','Noto Serif JP','Noto Serif CJK JP','Iowan Old Style','Palatino',serif";
export const fontBody =
  "'Hiragino Sans','Hiragino Kaku Gothic ProN','Noto Sans JP','Noto Sans CJK JP','Meiryo',system-ui,sans-serif";
export const fontMono =
  "ui-monospace,'SFMono-Regular','SF Mono','Menlo','Consolas','DejaVu Sans Mono','Liberation Mono',monospace";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const fmt = (n: number) => n.toLocaleString("en-US");

// 子持ち罫: 太 3px＋アキ 2px＋細 1px。太いほうを内側（下）に向ける
export function komochi(x: number, y: number, w: number, p: Palette) {
  return [
    `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${p.ink}"/>`,
    `<rect x="${x}" y="${y + 3}" width="${w}" height="3" fill="${p.ink}"/>`,
  ].join("");
}

// 見出しの罫: 細 1px＋アキ 2px＋太 2px を見出しの後ろに伸ばす
export function headingRule(x: number, y: number, w: number, p: Palette) {
  return [
    `<rect x="${x}" y="${y - 2}" width="${w}" height="1" fill="${p.ink}"/>`,
    `<rect x="${x}" y="${y + 1}" width="${w}" height="2" fill="${p.ink}"/>`,
  ].join("");
}

// 札の外枠（紙の地＋上に子持ち罫）。箱にはせず、下と左右は開けておく。title が空なら題を書かない
export function frame(opts: {
  w: number;
  h: number;
  title: string;
  p: Palette;
  label: string;
  body: string;
}) {
  const { w, h, title, p, label, body } = opts;
  const pad = 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<title>${esc(label)}</title>
<rect width="${w}" height="${h}" fill="${p.paper}"/>
${komochi(pad, 18, w - pad * 2, p)}
${title ? `<text x="${pad}" y="54" font-family="${fontDisplay}" font-size="20" font-weight="600" fill="${p.ink}" letter-spacing="0.06em">${esc(title)}</text>` : ""}
${body}
</svg>
`;
}

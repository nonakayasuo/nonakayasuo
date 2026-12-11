// 使い方:
//   bun build.ts static              → ../assets/ にスキル・挨拶・上下の帯の SVG を書く（main にコミットする）
//   bun build.ts stats <出力先>       → GitHub のデータからカードを書く（Actions が output ブランチへ置く）
//     トークンは STATS_TOKEN か GITHUB_TOKEN。非公開リポジトリも数えるなら本人の PAT を STATS_TOKEN に
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { activityCard, langsCard, statsCard } from "./cards.ts";
import { fetchStats } from "./github.ts";
import { bandCard, skillsCard, typingCard } from "./static.ts";
import { palettes, type Lang, type Mode } from "./theme.ts";

const LOGIN = "nonakayasuo";
// TeX は 2018 年の修論のリポジトリの分なので数えない
const EXCLUDE_LANGS = ["HTML", "CSS", "SCSS", "Jupyter Notebook", "TeX"];
const GREETING = ["Hey there! I'm nonakayasuo", "Full Stack Developer", "AI Engineer", "Always Learning New Things"];

const modes: Mode[] = ["light", "dark"];
const langs: Lang[] = ["ja", "en"];

async function write(dir: string, name: string, svg: string) {
  await mkdir(dir, { recursive: true });
  await Bun.write(join(dir, name), svg);
  console.log(`wrote ${join(dir, name)}`);
}

const [cmd, outArg] = process.argv.slice(2);

if (cmd === "static") {
  const dir = join(import.meta.dir, "..", "assets");
  for (const m of modes) {
    await write(dir, `typing-${m}.svg`, typingCard(GREETING, palettes[m]));
    await write(dir, `header-${m}.svg`, bandCard("header", m, palettes[m]));
    await write(dir, `footer-${m}.svg`, bandCard("footer", m, palettes[m]));
    for (const l of langs) await write(dir, `skills-${l}-${m}.svg`, skillsCard(l, palettes[m]));
  }
} else if (cmd === "stats") {
  const token = process.env.STATS_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) throw new Error("STATS_TOKEN か GITHUB_TOKEN を設定してください");
  const dir = outArg ?? join(import.meta.dir, "out");
  const s = await fetchStats(token, LOGIN, EXCLUDE_LANGS);
  for (const m of modes)
    for (const l of langs) {
      await write(dir, `stats-${l}-${m}.svg`, statsCard(s, l, palettes[m]));
      await write(dir, `langs-${l}-${m}.svg`, langsCard(s, l, palettes[m]));
      await write(dir, `activity-${l}-${m}.svg`, activityCard(s, l, palettes[m]));
    }
} else {
  console.error("bun build.ts static | stats <出力先>");
  process.exit(1);
}

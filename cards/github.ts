// GitHub の GraphQL API から、カードに使う数字を集める。
// トークンが非公開リポジトリを読めれば、その分も数と言語の割合に入る（リポジトリ名は出さない）。

const API = "https://api.github.com/graphql";

async function gql<T>(token: string, query: string, variables: Record<string, unknown>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(API, {
      method: "POST",
      headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "readme-cards" },
      body: JSON.stringify({ query, variables }),
    });
    const json = (await res.json().catch(() => ({}))) as { data?: T; errors?: unknown };
    if (res.ok && json.data && !json.errors) return json.data;
    if (attempt >= 3) throw new Error(`GraphQL ${res.status}: ${JSON.stringify(json.errors ?? json).slice(0, 500)}`);
    await new Promise((r) => setTimeout(r, 2000 * attempt));
  }
}

export type Day = { date: string; count: number };

export type Stats = {
  login: string;
  stars: number;
  repos: number;
  commitsYear: number;
  prs: number;
  issues: number;
  contributionsYear: number;
  contributionsAll: number;
  languages: { name: string; size: number }[];
  days: Day[]; // 全期間、日付の昇順
};

type RepoPage = {
  user: {
    repositories: {
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
      nodes: {
        stargazerCount: number;
        isFork: boolean;
        languages: { edges: { size: number; node: { name: string } }[] };
      }[];
    };
  };
};

type Overview = {
  user: {
    createdAt: string;
    pullRequests: { totalCount: number };
    issues: { totalCount: number };
    contributionsCollection: { contributionYears: number[] };
  };
};

type YearCollection = {
  user: {
    contributionsCollection: {
      totalCommitContributions: number;
      restrictedContributionsCount: number;
      contributionCalendar: {
        totalContributions: number;
        weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
      };
    };
  };
};

export async function fetchStats(token: string, login: string, excludeLangs: string[]): Promise<Stats> {
  const overview = await gql<Overview>(
    token,
    `query($login: String!) { user(login: $login) {
      createdAt
      pullRequests { totalCount }
      issues { totalCount }
      contributionsCollection { contributionYears }
    } }`,
    { login },
  );

  // 自分のリポジトリ（フォークは除く）
  let stars = 0;
  let repos = 0;
  const langBytes = new Map<string, number>();
  const exclude = new Set(excludeLangs.map((l) => l.toLowerCase()));
  let after: string | null = null;
  do {
    const page: RepoPage = await gql<RepoPage>(
      token,
      `query($login: String!, $after: String) { user(login: $login) {
        repositories(first: 100, after: $after, ownerAffiliations: OWNER, isFork: false) {
          pageInfo { hasNextPage endCursor }
          nodes { stargazerCount isFork languages(first: 20, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name } } } }
        }
      } }`,
      { login, after },
    );
    const r = page.user.repositories;
    for (const repo of r.nodes) {
      repos++;
      stars += repo.stargazerCount;
      for (const e of repo.languages.edges) {
        if (exclude.has(e.node.name.toLowerCase())) continue;
        langBytes.set(e.node.name, (langBytes.get(e.node.name) ?? 0) + e.size);
      }
    }
    after = r.pageInfo.hasNextPage ? r.pageInfo.endCursor : null;
  } while (after);

  // 年ごとのコントリビューション（全期間の連続記録に使う）
  const now = new Date();
  const days = new Map<string, number>();
  let contributionsAll = 0;
  for (const year of overview.user.contributionsCollection.contributionYears) {
    const from = new Date(Date.UTC(year, 0, 1));
    const to = new Date(Math.min(Date.UTC(year, 11, 31, 23, 59, 59), now.getTime()));
    const y = await gql<YearCollection>(
      token,
      `query($login: String!, $from: DateTime!, $to: DateTime!) { user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions restrictedContributionsCount
          contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
        }
      } }`,
      { login, from: from.toISOString(), to: to.toISOString() },
    );
    const cal = y.user.contributionsCollection.contributionCalendar;
    contributionsAll += cal.totalContributions;
    for (const w of cal.weeks) for (const d of w.contributionDays) days.set(d.date, d.contributionCount);
  }

  // 直近 1 年（今日を含む 365 日）
  const last = await gql<YearCollection>(
    token,
    `query($login: String!) { user(login: $login) {
      contributionsCollection {
        totalCommitContributions restrictedContributionsCount
        contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
      }
    } }`,
    { login },
  );
  const lc = last.user.contributionsCollection;
  for (const w of lc.contributionCalendar.weeks) for (const d of w.contributionDays) days.set(d.date, d.contributionCount);

  return {
    login,
    stars,
    repos,
    // 本人のトークンなら非公開リポジトリへのコミットも入る（GITHUB_TOKEN だと公開分だけ）
    commitsYear: lc.totalCommitContributions,
    prs: overview.user.pullRequests.totalCount,
    issues: overview.user.issues.totalCount,
    contributionsYear: lc.contributionCalendar.totalContributions,
    contributionsAll,
    languages: [...langBytes].map(([name, size]) => ({ name, size })).sort((a, b) => b.size - a.size),
    days: [...days].map(([date, count]) => ({ date, count })).sort((a, b) => a.date.localeCompare(b.date)),
  };
}

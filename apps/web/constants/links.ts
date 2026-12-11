export const GITHUB = {
  branch: "main",
  org: "shadcn-labs",
  repo: "inspectcn",
  user: "arhamkhnz",
} as const;

const githubUrl = `https://github.com/${GITHUB.org}/${GITHUB.repo}`;

export const LINK = {
  CHROME_WEB_STORE:
    "https://chromewebstore.google.com/detail/inspectcn/jmpjlakfdenblabkjbdcepoolnphdgen",
  DISCORD: "https://discord.gg/N6G36KhYK4",
  GITHUB: githubUrl,
  LICENSE: `${githubUrl}/blob/${GITHUB.branch}/LICENSE`,
  PORTFOLIO: "https://arham.cc",
  SHADCN_WEEKLY: "https://shadcnweekly.com",
  SHADCN_WEEKLY_LATEST_ISSUE: "https://www.shadcnweekly.com/issue/latest",
  SPONSOR: `https://github.com/sponsors/${GITHUB.user}`,
  X: "https://x.com/Arhamkhnz",
  X_SHADCN_LABS: "https://x.com/shadcnlabs",
} as const;

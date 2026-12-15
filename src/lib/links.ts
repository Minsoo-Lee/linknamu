// TODO: LinkedIn, Blog는 보여 주기용 더미 값. 실제 내용으로 교체 예정.
// id는 클릭 수를 저장하는 키이므로, 한 번 정한 뒤에는 바꾸지 않는다.
export const links = [
  { id: "github", title: "깃허브", url: "https://github.com/Minsoo-Lee", emoji: "🐙" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
] as const;

export type LinkId = (typeof links)[number]["id"];

export type ClickCounts = Record<LinkId, number>;

const linkIds = new Set<string>(links.map((link) => link.id));

export function isLinkId(value: unknown): value is LinkId {
  return typeof value === "string" && linkIds.has(value);
}

export function emptyClickCounts(): ClickCounts {
  return Object.fromEntries(links.map((link) => [link.id, 0])) as ClickCounts;
}

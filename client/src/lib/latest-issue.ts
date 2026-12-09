import { useQuery } from "@tanstack/react-query";
import { newestFirst, type Post } from "@/lib/admin-api";

export interface LatestIssue {
  label: string;
  date: string;
  title: string;
  slug: string | null;
  summary: string;
}

async function fetchPublicPosts(): Promise<Post[]> {
  const res = await fetch("/api/posts", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load news.");
  return newestFirst((await res.json()).posts as Post[]);
}

function publishedTime(post: Post): number {
  return post.publishedAt ? new Date(post.publishedAt).getTime() : 0;
}

function formatIssueMonth(value: string | null): string {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "Africa/Windhoek" });
}

/** The newest published article, presented as the current newsletter issue. Issue number = count of published articles. */
export function useLatestIssue(): LatestIssue | null {
  const { data: posts } = useQuery<Post[]>({ queryKey: ["/api/posts"], queryFn: fetchPublicPosts });
  if (!posts || posts.length === 0) return null;

  const latest = [...posts].sort((a, b) => publishedTime(b) - publishedTime(a))[0];
  return {
    label: `Issue ${posts.length}`,
    date: formatIssueMonth(latest.publishedAt),
    title: latest.title,
    slug: latest.slug,
    summary: latest.excerpt ?? "",
  };
}

export function formatIssueLine(issue: Pick<LatestIssue, "label" | "date" | "title">): string {
  return [issue.label, issue.date, issue.title].filter(Boolean).join(" | ");
}

import Link from "next/link";
import { formatPostDate } from "@/lib/format";
import type { PostMeta } from "@/lib/posts";

type PostListProps = {
  posts: PostMeta[];
};

export function PostList({ posts }: PostListProps) {
  return (
    <ul className="list-none space-y-2 p-0">
      {posts.map((post) => (
        <li key={post.slug} className="flex items-baseline justify-between gap-4">
          <Link
            href={`/writing/${post.slug}`}
            className="font-heading font-normal no-underline hover:underline"
          >
            {post.title}
          </Link>
          <time
            dateTime={post.date}
            className="shrink-0 text-sm text-muted"
          >
            {formatPostDate(post.date)}
          </time>
        </li>
      ))}
    </ul>
  );
}

import { BeehiivEmbed } from "@/components/BeehiivEmbed";
import { PostList } from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <h1 className="mb-8 font-heading text-[32px] font-bold">The Working File</h1>
      <p className="mb-8 text-sm text-muted">
        Notes on local media, newsletters, travel, and Newcastle
      </p>

      <BeehiivEmbed />

      {posts.length > 0 ? <PostList posts={posts} /> : null}
    </main>
  );
}

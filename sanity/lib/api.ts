import "server-only";
import { client } from "./client";
import { postsQuery, postQuery, postPathsQuery } from "./queries";

export interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt: string;
  mainImage?: {
    asset: { _ref: string };
    alt?: string;
  };
  body?: unknown[];
  tags?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export async function getAllPosts(): Promise<Post[]> {
  try {
    if (!client.config().projectId) {
      return [];
    }
    return await client.fetch(postsQuery);
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  try {
    if (!client.config().projectId) {
      return null;
    }
    return await client.fetch(postQuery, { slug });
  } catch (error) {
    console.error(`Error fetching post ${slug}:`, error);
    return null;
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    if (!client.config().projectId) {
      return [];
    }
    return await client.fetch(postPathsQuery);
  } catch (error) {
    console.error("Error fetching post slugs:", error);
    return [];
  }
}

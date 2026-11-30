import type { ComponentType } from "react";
import * as b2aMarketing from "./posts/b2a-marketing";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  description: string;
  excerpt: string;
  image: string;
};

export type Post = PostMeta & {
  Body: ComponentType;
};

const modules: readonly { meta: PostMeta; default: ComponentType }[] = [b2aMarketing];

export const posts: readonly Post[] = modules
  .map((postModule) => ({ ...postModule.meta, Body: postModule.default }))
  .sort((firstPost, secondPost) => secondPost.date.localeCompare(firstPost.date));

export const postBySlug: Record<string, Post> = Object.fromEntries(
  posts.map((post) => [post.slug, post]),
);

export const latestPostDate =
  posts.length > 0
    ? new Date(Math.max(...posts.map((post) => new Date(post.date).getTime())))
    : new Date(0);

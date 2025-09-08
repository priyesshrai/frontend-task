import { User, Post } from "@/types";

declare global {
  var users: User[] | undefined;
}

export const user: User[] = global.users || (global.users = []);

export const posts: Post[] = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  title: `Mock Post ${i + 1}`,
  body: `This is the content of post ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien at nunc tristique commodo.`,
  image: `https://dummyimage.com/600x400/cccccc/000000&text=Post+${i + 1}`,
  likes: 0,
}));

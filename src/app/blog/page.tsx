import Posts from "@/components/posts";
import { Suspense } from "react";

const getPosts = () =>
    fetch("https://dummyjson.com/posts")
    .then((data) => data.json()) // convert from json to object
    .then((blogs) => blogs.posts) // return js object from then above
    .catch((error) => console.log(error)) // catch error

    
export default function Page() {
  // Don't await the data fetching function
  const posts = getPosts();

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Posts posts={posts} />
    </Suspense>
  );
}

import React from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface DetailPostProps {
  post: Post;
}

function DetailPost({ post }: DetailPostProps) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <p><b>Tác giả:</b> {post.author}</p>
    </div>
  );
}

export default DetailPost;

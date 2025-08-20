
import React, { useState } from "react";
import DetailPost from "./DetailPost";

function ListPost() {
  const [posts] = useState([
    { id: 1, title: "React là gì?", content: "React là thư viện JS phổ biến", author: "Nguyễn Văn A" },
    { id: 2, title: "Props và State", content: "Props dùng để truyền dữ liệu, State dùng để quản lý dữ liệu", author: "Trần Thị B" },
    { id: 3, title: "Component trong React", content: "Component giúp tái sử dụng code", author: "Lê Văn C" },
  ]);

  return (
    <div>
      <h2>Danh sách bài viết</h2>
      {posts.map((post) => (
        <DetailPost key={post.id} post={post} />
      ))}
    </div>
  );
}

export default ListPost;

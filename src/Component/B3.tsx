import React, { useState } from "react";

function B3() {
  const [users] = useState([
    { id: 1, name: "Nguyễn Văn A", address: "Hà Nội" },
    { id: 2, name: "Trần Thị B", address: "Đà Nẵng" },
    { id: 3, name: "Lê Văn C", address: "TP. Hồ Chí Minh" },
  ]);

  return (
    <div>
      <h2>Danh sách người dùng</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <p>ID: {user.id}</p>
            <p>Họ tên: {user.name}</p>
            <p>Địa chỉ: {user.address}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default B3;

import React, { useState } from "react";

function B2() {
  const [id] = useState("1");
  const [name] = useState("Nguyễn Khắc Phong");
  const [dob] = useState("01/01/2006");
  const [address] = useState("Hà Nội");

  return (
    <div>
      <h2>Thông tin cá nhân</h2>
      <p>Mã SV: {id}</p>
      <p>Họ và tên: {name}</p>
      <p>Ngày sinh: {dob}</p>
      <p>Địa chỉ: {address}</p>
    </div>
  );
}

export default B2;

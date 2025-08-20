import React, { useState } from "react";

function B1() {
  const [name] = useState("Khắc Phong"); 

  return (
    <div>
      <p>Tên của tôi là: {name}</p>
    </div>
  );
}

export default B1;
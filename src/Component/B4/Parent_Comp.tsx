import React, { useState } from "react";
import Children_Comp from "./Children_Comp";

function Parent_Comp() {
  const [name] = useState("Nguyễn Khắc Phong");

  return (
    <div>
      <h2>Đây là component cha</h2>
      <Children_Comp name={name} />
    </div>
  );
}

export default Parent_Comp;
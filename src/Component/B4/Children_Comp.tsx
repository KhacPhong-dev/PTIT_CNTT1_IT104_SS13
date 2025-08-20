import React from "react";

interface ChildrenProps {
  name: string;
}

function Children_Comp({ name }: ChildrenProps) {
  return (
    <div>
      <h3>Đây là component con</h3>
      <p>Xin chào, mình là: {name}</p>
    </div>
  );
}

export default Children_Comp;
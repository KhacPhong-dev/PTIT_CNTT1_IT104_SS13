
import React, { useState } from "react";
import Children_Comp from "./Children_Comp";

function Parent_Comp() {
  const [product] = useState({
    id: 1,
    name: "Laptop Dell",
    price: 15000000,
    quantity: 10,
  });

  return (
    <div>
      <h2>Đây là component cha</h2>
      <Children_Comp product={product} />
    </div>
  );
}

export default Parent_Comp;

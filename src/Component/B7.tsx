import React, { useState } from "react";

function B7() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState<"english" | "vietnamese">("english");

  const content =
    language === "english"
      ? "Hello, welcome to my application!"
      : "Xin chào, chào mừng bạn đến với ứng dụng của tôi!";

  const appStyle = {
    backgroundColor: theme === "light" ? "white" : "#333",
    color: theme === "light" ? "black" : "white",
    minHeight: "100vh",
    padding: "20px",
  };

  return (
    <div style={appStyle}>
      <h1>Ứng dụng React - Quản lý trạng thái</h1>
      <p>{content}</p>
      <div>
        <button onClick={() => setTheme("light")}>Light</button>
        <button onClick={() => setTheme("dark")}>Dark</button>
      </div>
      <div>
        <button onClick={() => setLanguage("english")}>English</button>
        <button onClick={() => setLanguage("vietnamese")}>Vietnamese</button>
      </div>
    </div>
  );
}

export default B7;

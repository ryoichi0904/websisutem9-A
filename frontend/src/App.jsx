import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");

  // 初回表示時にメッセージ取得
  useEffect(() => {
    fetch("api/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));
  }, []);

  // 投稿
  const handleSubmit = async () => {
    if (username === "" || text === "") {
      alert("ユーザー名とメッセージを入力してください");
      return;
    }

    const res = await fetch("api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        text,
      }),
    });

    const newMessage = await res.json();

    setMessages([newMessage, ...messages]);
    setUsername("");
    setText("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>好きなもの掲示板</h1>

      <input
        type="text"
        placeholder="ユーザー名"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="好きなもの"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleSubmit}>投稿</button>

      <hr />

      {messages.map((message) => (
        <div key={message.id}>
          <b>{message.username}</b>：{message.text}
        </div>
      ))}
    </div>
  );
}

export default App;
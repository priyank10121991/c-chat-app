
import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { useHistory } from "react-router-dom";
import "./Chat.css";

const ENDPOINT = process.env.REACT_APP_API_URL;

const Chat = () => {
  const history = useHistory();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [connected, setConnected] = useState(false);

  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("user") || "null");

    if (!currentUser || !localStorage.getItem("token")) {
      history.replace("/login");
      return;
    }

    const socket = io(ENDPOINT);
    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);

      socket.emit("joined", {
        user: currentUser.name
      });
    });

    socket.on("disconnect", () => {
      setConnected(false);
    });

    socket.on("welcome", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("userJoined", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("leave", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("sendMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };

  }, [history]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || !socketRef.current?.connected) {
      return;
    }

    socketRef.current.emit("message", {
      message: trimmedMessage
    });

    setMessage("");
  };

  const logout = () => {
    socketRef.current?.disconnect();

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    history.replace("/login");
  };

  return (
    <div className="chatPage">

      <div className="chatContainer">

        {/* Header */}
        <header className="chatHeader">

          <div className="chatBrand">
            <div className="brandIcon">C</div>

            <div>
              <h2>C Chat</h2>
              <span>Real-time messaging</span>
            </div>
          </div>

          <div className="headerRight">
            <span className="connectionStatus">
              <span className={`statusDot ${connected ? "online" : ""}`}></span>
              {connected ? "Online" : "Connecting..."}
            </span>

            <button className="logoutBtn" onClick={logout}>
              Logout
            </button>
          </div>

        </header>

        {/* User Info */}
        <div className="chatWelcome">
          <div className="userAvatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>Welcome, {user?.name}</h3>
            <p>{user?.email}</p>
          </div>
        </div>

        {/* Messages */}
        <div className="chatMessages">

          {messages.length === 0 && (
            <div className="emptyChat">
              <div className="emptyIcon">💬</div>
              <h3>Welcome to C Chat!</h3>
              <p>Start a conversation with everyone.</p>
            </div>
          )}

          {messages.map((item, index) => {
            const isOwnMessage = item.id === socketRef.current?.id;
            const isAdmin = item.user === "Admin";

            return (
              <div
                key={index}
                className={`messageRow ${
                  isAdmin ? "systemRow" : isOwnMessage ? "ownRow" : "otherRow"
                }`}
              >

                {!isAdmin && !isOwnMessage && (
                  <div className="messageAvatar">
                    {item.user?.charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="messageContent">

                  {!isAdmin && !isOwnMessage && (
                    <span className="messageSender">{item.user}</span>
                  )}

                  <div className="messageBubble">
                    {item.message}
                  </div>

                  {isOwnMessage && (
                    <span className="messageSender ownSender">You</span>
                  )}

                </div>

              </div>
            );
          })}

          <div ref={bottomRef}></div>

        </div>

        {/* Message Input */}
        <form className="chatInputArea" onSubmit={sendMessage}>

          <input
            type="text"
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={!connected}
          />

          <button
            type="submit"
            disabled={!connected || !message.trim()}
          >
            Send
            <span>➤</span>
          </button>

        </form>

        <div className="chatFooter">
          Messages are shared with everyone connected to this chat.
        </div>

      </div>

    </div>
  );
};

export default Chat;

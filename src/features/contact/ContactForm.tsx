"use client";
import { useState } from "react";
export default function ContactForm() {
  const [message, setMessage] = useState("");
  return (
    <div className="contact">
      <div>
        <h3>Arwin Marinta</h3>
        <p>Full Stack Developer · Indonesia</p>
      </div>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          setMessage("Demo only — backend not connected.");
        }}
      >
        <label>
          Name
          <input required />
        </label>
        <label>
          Email
          <input type="email" required />
        </label>
        <label>
          Message
          <textarea required rows={5} />
        </label>
        <button className="btn primary">Send message ↗</button>
        <output style={{ display: "block", marginTop: 12 }}>{message}</output>
      </form>
    </div>
  );
}

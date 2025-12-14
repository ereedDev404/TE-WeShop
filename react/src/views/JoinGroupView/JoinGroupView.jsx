import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./JoinGroupView.module.css";

export default function JoinGroupView() {

  const [name, setName] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user?.id;

    if (!userId) {
      navigate("/login");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("Log in to create group");
      return;
    }

  };

  return (
    <div>
      <h1>Join Group</h1>
      <br />
      <form onSubmit={handleSubmit}>
        <label>Enter Invitation Code:</label>
        <input
          value={inviteCode}
          onChange={(e) => setInviteCode(e.target.value)}
          required
        />
        <br />
        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}
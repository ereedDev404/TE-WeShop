import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./CreateGroupView.module.css";

export default function CreateGroupView() {

  const [name, setName] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userId = parseInt(localStorage.getItem("user"));

    if (!userId) {
      setMessage("Log in to create group");
      return;
    }

    const groupData = { groupName:name, inviteCode:inviteCode, createdBy:userId };

    try {
      const response = await fetch("http://localhost:9000/api/group", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(groupData),
      });

      if (response.ok) {
        setMessage("Group created successfully!");

        //redirect to homepage
        setTimeout(() => {
          navigate("/");
        }, 1000);

        //clear form
        setName("");
        setInviteCode("");
      } else {
        setMessage("Failed to create group. Please try again.");
      }
    } catch (error) {
      console.error("Error creating group:", error);
      setMessage("Error connecting to server.");
    }
  };

  return (
    <div>
      <h1>Create a New Group</h1>
      <br />
      <form onSubmit={handleSubmit}>
        <label>Group Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />
        <label>Invitation Code:</label>
        <input
          value={inviteCode}
          onChange={(e) => setInviteCode(e.target.value)}
          required
        />
        <br />
        <button type="submit">
          Create Group
        </button>
      </form>
    </div>
  );
}
import { useNavigate } from "react-router-dom";

export default function HomeView() {

  const navigate = useNavigate();

  const goToCreateGroup = () => {
    navigate("/createGroup");
  };

  return (
    <div>
      <h1>Home</h1>
      <br />
      <p>Welcome to the home page!</p>
      <br />
      <button onClick={goToCreateGroup}>
        Create New Group
      </button>
    </div>
  );
}
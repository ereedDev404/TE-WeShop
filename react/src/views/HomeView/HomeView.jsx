
import { useNavigate } from "react-router-dom";
import styles from "./HomeView.module.css";

export default function HomeView() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const goToCreateGroup = () => {

    if (!userId) {
      navigate("/login");
      return;
    }
    navigate("/group/create");
  };

  const goToJoinGroup = () => {

    if (!userId) {
      navigate("/login");
      return;
    }
    navigate("/group/join");
  };

  return (
    <div>
      <br />
      <div className={styles.heroBackground}>
      <div className={styles.heroPanel}></div>
      <div className={styles.container}>
        <h1 className={styles.title}>WeShop</h1>
        <br />
        <p className={styles.subtitle}>Claim a list, lighten the load.</p>
        
        <button className={styles.button} onClick={goToCreateGroup}>
          Create Group
        </button>
        <button className={styles.button} onClick={goToJoinGroup}>
          Join Group
        </button>
      </div>
    </div>
    </div>
  );
}


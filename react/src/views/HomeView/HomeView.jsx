
import { useNavigate } from "react-router-dom";
import styles from "./HomeView.module.css";

export default function HomeView() {

  const navigate = useNavigate();

  const goToCreateGroup = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user?.id;

    if (!userId) {
      navigate("/login");
      return;
    }
    navigate("/group/create");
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
          Create New Group
        </button>
      </div>
    </div>
    </div>
  );
}


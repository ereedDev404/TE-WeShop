
import { useNavigate } from "react-router-dom";
import styles from "./HomeView.module.css";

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
<<<<<<< Updated upstream
    <div className={styles.heroBackground}>
=======
      <br />
      <div className={styles.heroBackground}>
>>>>>>> Stashed changes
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


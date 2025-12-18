import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import styles from '../../views/UserProfileView/UserProfileView.module.css';

export default function UserProfileView() {
  const { user } = useContext(UserContext);

  return (
    <div>
      < div className="heroWrapper">
      <div className="heroPanel">
        <div className="pageTitleWrapper">
      <h1 className={styles.title}>Hello, {user.username}!</h1>
      <br />
      <p className={styles.subtitle}></p>
    </div>
    </div>
    </div>
    </div>
  );
}
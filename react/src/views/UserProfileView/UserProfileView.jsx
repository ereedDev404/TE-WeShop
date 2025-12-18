import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../context/UserContext';
import { Link } from "react-router-dom";
import styles from '../../views/UserProfileView/UserProfileView.module.css';


export default function UserProfileView() {
  const { user } = useContext(UserContext);





  return (
    <div>
      < div className="heroWrapper">
        <div className="heroPanel">
          <div className="pageTitleWrapper">
            <h1 className={styles.title}>Profile</h1>
            <h2 className={styles.subtitle}>Hello, {user.username}!</h2>
          

            <section className={styles.profileSection}>
              <div className={styles.groupActions}>
                
                <Link to="/users/${user.id}/groups" className={styles.button}>
                My Groups</Link>
                <Link to="/group/join" className={styles.button}>
                Join Group</Link>

                <Link to="/group/create" className={styles.button}>
                Create Group</Link>
    
              </div>
            </section>
  
            <p className={styles.subtitle}></p>
          </div>
        </div>
      </div>
    </div>
  );
}
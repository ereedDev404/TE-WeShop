import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../context/UserContext';
import axios from "axios";

import styles from '../../views/UserProfileView/UserProfileView.module.css';


export default function UserProfileView() {
  const { user } = useContext(UserContext);
  const [groups, setGroups] = useState([]);
  const isClaimed = groups.length > 0;


  useEffect(() => {
    async function fetchGroups() {
      if (!user || !user.id) return;

      try {
        const res = await axios.get(
          `http://localhost:9000/api/user/${user.id}/groups`
        );
        console.log("groups API response:", res.data);
        setGroups(res.data);
      } catch (err) {
        console.error("Failed to retrieve groups.", err)
      }
    }
    fetchGroups();
  },
    [user]);




  return (
    <div>
      < div className="heroWrapper">
        <div className="heroPanel">
          <div className="pageTitleWrapper">
            <h1 className={styles.title}>Hello, {user.username}!</h1>
            <section className="profileSection">
              <h2>Account</h2>
              <p><strong>Username:</strong>{user.username}</p>
            </section>
            <section className="profileSection">
              <h2>Groups</h2>

              {groups.length === 0 ? (
                <p>You are not part of any groups yet.</p>
              ) : (
                <ul>
                  {groups.map(group => (
                    <li key={group.id}>
                      {group.name}
                      {group.role && <em> - {group.role}</em>}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="profileSection">
              <h2>Status</h2>
              <p className={isClaimed ? styles.claimed : styles.available}>
                {isClaimed ? "Claimed" : "Available"}</p>
            </section>
            <p className={styles.subtitle}></p>
          </div>
        </div>
      </div>
    </div>
  );
}
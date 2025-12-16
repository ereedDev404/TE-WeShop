import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./UsersGroupsView.module.css";



export default function UserGroupsView() {
    const { userId } = useParams();
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    const goToGroupLists = (groupId) => {
        navigate(`/groups/${groupId}/lists`);
    };


    const goToJoinGroup = () => {
        navigate("/group/join");
    };

    const goToLeaveGroup = (inviteCode) => {
        navigate(`/groups/leave/${inviteCode}`);
    }


    useEffect(() => {
        async function fetchGroupsAndLists() {
            try {
                setLoading(true);
                setError(null);
                const token = localStorage.getItem("token");
                if (!token) {
                    //setMessage("Log in to retrieve groups");
                    return;
                }

                //Fetch the user's groups
                const groupsRes = await fetch(`http://localhost:9000/api/users/groups`, {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                });
                if (!groupsRes.ok) throw new Error("Failed to retrieve groups");


                const groupsData = await groupsRes.json();

                //Fetch lists for each group
                const groupsWithLists = await Promise.all(
                    groupsData.map(async (group) => {
                        const listsRes = await fetch(`http://localhost:9000/api/group/${group.groupId}/lists`, {
                            headers: {
                                "Content-Type": "application/json",
                                "Authorization": `Bearer ${token}`
                            },
                        }

                        );
                        if (!listsRes.ok) throw new Error(`Failed to retrieve lists for group ${group.id}`);

                        const listsData = await listsRes.json();
                        return { ...group, lists: listsData };
                    })
                );

                setGroups(groupsWithLists);
            } catch (err) {
                console.error(err);
                setError("Failed to retrieve groups and lists. Please try again later.");

            } finally {
                setLoading(false);
            }
        }

        fetchGroupsAndLists();
    }, [userId]);

    if (error) {
        return <p>{error}</p>
    }



    return (
        <div>
            <h2>Users Groups And Lists</h2>

            <button onClick={goToJoinGroup}>
                Join Group
            </button>

            {groups.length === 0 ? (
                <p>No groups found.</p>
            ) : (

                groups.map(group => (
                    <div key={group.groupId}>
                        <button className={styles.button} onClick={() => goToGroupLists(group.groupId)}>
                            {group.groupName}
                        </button>


                        {group.lists.length === 0 ? (
                            <p>No lists yet</p>
                        ) : (
                            <ul>
                                {group.lists.map(list => (
                                    <li key={list.listId}>
                                        <Link to={`/groups/${group.groupId}/lists`}>
                                            {list.name}
                                        </Link>

                                        {/* Claim status colored cirlce*/}
                                        <span
                                            className={list.claimedBy ? "status-claimed" : "status-open"}
                                            style={{ marginLeft: "10px" }}
                                        >
                                            {list.claimedBy
                                                ? `Claimed by ${list.claimedBy}`
                                                : "Available"}
                                        </span>
                                        <span style={{ marginLeft: "8px" }}>
                                            {list.items} items
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

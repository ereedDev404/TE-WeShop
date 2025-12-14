import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./GroupListsView.module.css";


export default function GroupListsView() {
    const { groupId } = useParams(); //placeholder for API request
    const [shoppingLists, setShoppingLists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        async function fetchGroupList() {
            try {
                setLoading(true);
                setError(null);

                //Fetch the group's list
                const response = await fetch(`http://localhost:9000/api/group/${groupId}/lists`);

                if (!response.ok) {
                    throw new Error("Network not responding");
                }

                const data = await response.json();

                //Sort list alphabetically
                data.sort((a, b) => a.listName.localeCompare(b.listName));


                setShoppingLists(data);
            } catch (err) {
                console.error("Failed to retrieve lists", err);
                setError("Failed to load shopping list. Please try again later.")
            } finally {
                setLoading(false);
            }
        }
        fetchGroupList();
    }, [groupId]);

    if (loading) {
        return <p>Loading shopping lists...</p>;
    }
    if (error) {
        return <p>{error}</p>
    }


    return (
        <div className={styles.container}>
            <h2>Shopping Lists</h2>
            {/* Empty UI State */}
            {shoppingLists.length === 0 ? (
                <div className={styles.emptyState}>
                    <p>No shopping lists yet.</p>
                    <button className={styles.createButton}>Create your first list</button>
                </div>
            ) : (

                <ul className={styles.listWrapper}>
                    {shoppingLists.map(list => (
                        <li key={list.id} style={{ marginBottom: "10px" }}>
                            <Link to={`/list/${list.id}`}>
                                <strong>{list.listName}</strong>
                            </Link>

                            {/* Claim status colored cirlce*/}
                            <span className={`${styles.pill} ${list.claimedBy ? styles.claimed : styles.available
                                }`}
                            >
                                {list.claimedBy
                                    ? `Claimed by ${list.claimedByUsername || "User #" + list.claimedBy}`
                                    : "Available"}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

}

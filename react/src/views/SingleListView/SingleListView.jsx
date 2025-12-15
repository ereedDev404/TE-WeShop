import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import styles from "./SingleListView.module.css";

export default function SingleListView() {
    const { listId } = useParams();
    const { currentUser } = useContext(AuthContext);

    const [list, setList] = useState({ items: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    async function fetchList() {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:9000/api/list/${listId}`, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            })
            if (!response.ok)
                throw new Error("Failed to retrieve list");
            const data = await response.json();
            setList(data);

        } catch (err) {
            console.error("Failed to retrieve list:", err);
            setError("Could not load list");
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        fetchList();
    }, [listId]);


    async function handleClaim() {
        //  if (!currentUser) return; // Safety check

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(`http://localhost:9000/api/list/${listId}/claim`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            });

            if (!response.ok) throw new Error("Claim failed");
            fetchList();
        } catch (err) {
            console.error("Failed to claim list", err);
        }
    }

    async function handleUnclaim() {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(`http://localhost:9000/api/list/${listId}/unclaim`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            });

            if (!response.ok) throw new Error("Unclaim failed");
            //     const updatedList = await response.json();
            //     setList(updatedList);
            fetchList();
        } catch (err) {
            console.error("Failed to unclaim list:", err);
        }
    }

    if (loading) return <p>Loading list...</p>;
    if (error) return <p>{error}</p>;
    if (!list) return <p>List not found</p>;

    const isClaimed = list.claimedBy && list.claimedBy !== 0;
    const isClaimedByMe = currentUser && list.claimedBy === currentUser.id;

    return (
        <div>
            {/*List name and claim Status using colored circle.*/}
            <h2>
                {list.listName}
                <span
                    className={`${styles.pill} ${isClaimed ? styles.claimed : styles.available
                        }`}
                >
                    {isClaimed
                        ? `Claimed by ${list.claimedByUsername || "User #" + list.claimedBy}`
                        : "Available"}
                </span>
            </h2>
            {/* claim / unclaim UI */}
            <div>
                {!isClaimed && (
                    <>
                        <p>This list is not claimed</p>
                        <button onClick={handleClaim}>Claim this list</button>
                    </>
                )}

                {isClaimed && !isClaimedByMe && (
                    <p>
                        This list is claimed by <strong>User #{list.claimedBy}</strong> {/* . ?*/}
                    </p>
                )}

                {isClaimedByMe && (
                    <>
                        <p>You have claimed this list</p>
                        <button onClick={handleUnclaim}>Unclaim</button>
                    </>
                )}
            </div>
            {/* Items */}
            <h3>Items</h3>
            <ul>
                {Array.isArray(list.items) &&
                    list.items.map(item => (
                        <li key={item.itemId}>
                            {item.itemName} - {item.quantity}
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}
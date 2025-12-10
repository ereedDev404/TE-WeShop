import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


export default function SinlgeListView() {
    const { listId } = useParams();
    const [list, setList] = useState(null);
    const [loading, setLoading] = useState(true);

    //TODO: Replace with actual loggied in user ID 
    const currentUserId = 5;

    useEffect(() => {
        async function fetchList() {
            try {
                const response = await fetch(`http://localhost:9000/api/list/%{listId}`);
                const data = await response.json();
                setList(data);
            } catch (err) {
                console.error("Using mock list");

                //Mock list data to be replaced
                setList({
                    id: listId,
                    name: "Grocers",
                    claimedBy: null,  // or a userId
                    items: [
                        { id: 1, name: "Milk", qty: 1 },
                        { id: 2, name: "Eggs", qty: 1 },
                        { id: 3, name: "Bread", qty: 2 },
                    ]
                });
            } finally {
                setLoading(false);
            }
        }

        fetchList();
    }, [listId]);

    async function handleClaim() {
        try {
            const response = await fetch(`http:localhost:9000/api/list/${listId}/claim`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId: currentUserId })
            });

            const updatedList = await response.json();
            setList(updatedList);
        } catch (err) {
            console.error("Failed to claim list", err);
        }
    }

    async function handleUnclaim() {
        try {
            const response = await fetch(`http:localhost:9000/api/list/${listId}/unclaim`, {
                method: "PUT"
            });

            const updatedList = await response.json();
            setList(updatedList);
        } catch (err) {
            console.error("Failed to unclaim list:", err);
        }
    }

    if (loading) return <p>Loading list...</p>;
    if (!list) return <p>List not found</p>;

    const isClaimed = list.claimedBy !== null;
    const isClaimedByme = list.claimedby === currentUserId;

    return (
        <div>
            <h2>{list.name}</h2>

            {/*Claim Status on UI*/}
            <div>
                {listClaimed && (
                    <>
                        <p>This list is not claimed</p>
                        <button onClick={handleClaim}>Claim this list</button>
                    </>
                )}

                {isClaimed && !isClaimedByme && (
                    <p>
                        This list is claimed by <strong>User #{list.claimedBy}</strong> {/* . ?*/}
                    </p>
                )}

                {isClaimedByme && (
                    <>
                        <p>You have claimed this list</p>
                        <button onClick={handleUnclaim}>Unclaim</button>
                    </>
                )}
            </div>
            {/* Items */}
            <h3>Items</h3>
            <ul>
                {list.items.map(item => (
                    <li key={item.id}>
                        {item.name} - {item.qty}
                    </li>
                ))}
            </ul>
        </div>
    );
}
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./GroupListsView.module.css";


export default function GroupListsView() {
    const { groupId } = useParams(); //placeholder for API request
    const [shoppingLists, setShoppingLists] = useState([]);

    //Mock data until API is ready
    useEffect(() => {
        const mockLists = [
            { id: 1, name: "Lowe's", items: 4 },
            { id: 2, name: "Pharmacy", items: 2 },
            { id: 3, name: "Groceries", items: 15 },
        ];

        //Sorting list alphabetically
        mockLists.sort((a, b) => a.name.localeCompare(b.name));

        setShoppingLists(mockLists);
    }, [groupId]);


    function handleListClick(listId) {   //placeholder for something like ()`/groups/${groupId}/lists/${listId}`)
        console.log("Clicked list:", listId);
    }

    return (
        <div className={styles.container}>
            <h2>Shopping Lists</h2>
            {/* Empty UI State */}
            {shoppingLists.length === 0 && (
                <div className={styles.emptyState}>
                    <p>No shopping lists yet.</p>
                    <button className={styles.createButton}>Create your first list</button>
                </div>
            )}

            {/* List of Shopping Lists*/}
            {shoppingLists.length > 0 && (
                <ul className={styles.listWrapper}>
                    {shoppingLists.map(lists => (
                        <li key={lists.id} style={{ marginBottom: "10px" }}>
                            <Link to={`/lists/${list.id}`}>
                                <strong>{lists.name}</strong> - {lists.items} items
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
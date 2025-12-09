import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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
    }, { groupId });

    //placeholder for something like ()`/groups/${groupId}/lists/${listId}`)

    return (
        <div>
            <h2>Shopping Lists</h2>
            <ul>
                {shoppingLists.map(lists => (
                    <li key={lists.id} style={{ marginBottom: "10px" }}>
                        <strong>{lists.name}</strong> - {lists.items} items
                    </li>
                ))}
            </ul>
        </div>
    );
}
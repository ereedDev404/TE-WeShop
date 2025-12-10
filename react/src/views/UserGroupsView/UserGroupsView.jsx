import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";



export default function UserGroupsView() {
    const { userId } = useParams();
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        async function fetchGroupsAndLists() {
            try {
                //Fetch the user's groups
                //Replace with actual endpoint
                const groupsRes = await fetch(`http://localhost:9000/users/${userId}/groups`);
                const groupsData = await groupsRes.json();

                //Fetch lists for each group
                const groupsWithLists = await Promise.all(
                    groupsData.map(async (group) => {
                        const listsRes = await fetch(`http://localhost:9000/api/group/${group.id}/lists`);
                        const listsData = await listsRes.jason();
                        return { ...group, lists: listsData };
                    })
                );

                setGroups(groupsWithLists);
            } catch (err) {
                console.error("Mock data as placeholder");


                setGroups([
                    {
                        id: 1,
                        name: "Groceries Group",
                        lists: [
                            { id: 101, name: "Weekly Groceres", items: 10 },
                            { id: 102, name: "Party Supplies", items: 5 },
                        ],
                    },
                    {
                        id: 2,
                        name: "Hardware Group",
                        lists: [
                            { id: 201, name: "Home Improvement", items: 7 },
                        ],
                    },
                ]);
            }
        }

        fetchGroupsAndLists();
    }, [userId])


    return (
        <div>
            <h2>Users Groups And Lists</h2>

            {groups.map(group => (
                <div key={group.id}>
                    <h3>{group.name}</h3>

                    {group.lists.length === 0 ? (
                        <p>No lists yet</p>
                    ) : (
                        <ul>
                            {group.lists.map(list => (
                                <li key={list.id}>
                                    <Link to={`/groups/${group.id}/lists`}>{group.name}</Link>
                                    {list.name} - {list.items} items
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            ))}
        </div>
    );
}
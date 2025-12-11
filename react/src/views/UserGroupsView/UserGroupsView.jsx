import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";



export default function UserGroupsView() {
    const { userId } = useParams();
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchGroupsAndLists() {
            try {
                setLoading(true);
                setError(null);

                //Fetch the user's groups
                const groupsRes = await fetch(`http://localhost:9000/users/${userId}/groups`);
                if (!groupsRes.ok) throw new Error("Failed to retrieve groups");


                const groupsData = await groupsRes.json();

                //Fetch lists for each group
                const groupsWithLists = await Promise.all(
                    groupsData.map(async (group) => {
                        const listsRes = await fetch(`http://localhost:9000/api/group/${group.id}/lists`);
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

            {groups.length === 0 ? (
                <p>No groups found.</p>
            ) : (

                groups.map(group => (
                    <div key={group.id}>
                        <h3>{group.name}</h3>


                        {group.lists.length === 0 ? (
                            <p>No lists yet</p>
                        ) : (
                            <ul>
                                {group.lists.map(list => (
                                    <li key={list.id}>
                                        <Link to={`/groups/${group.id}/lists/${list.id}`}>
                                            {list.name}
                                        </Link>

                                        {/* Claim status colored cirlce*/}
                                        <span 
                                    className={list.claimedBy ? "status-claimed" : "status-open"}
                                style={{ marginLeft: "10px" }}
                                >
                                    {list.claimedBy
                                    ? 'Claimed by User #${list.claimedBy}'
                                    : "Available"}
                                </span>
                                        <span style={{ marginLeft: "8px"}}>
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

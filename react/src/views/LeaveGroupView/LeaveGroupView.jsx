import { useNavigate, useParams } from "react-router-dom";


export default function LeaveGroupView() {
    const navigate = useNavigate();
    const { inviteCode } = useParams();


    const handleLeaveGroup = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch("http://localhost:9000/api/group/leave", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({inviteCode})
        }
       );

            if (!response.ok) {
                throw new Error ("Failed to leave group");
            }
            navigate("/users/group"); //go back to user's groups page
        } catch(error) {
            console.error(error);
            alert("Could not leave group");
        }
    };

    return (
        <div>
            <h2>Leave Group</h2>
            <p>Are you sure you want to leave this group?</p>

            <button onClick={() => navigate(-1)}>
                Cancel
            </button>
        </div>
    );
}
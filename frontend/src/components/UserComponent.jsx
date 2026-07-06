import { useEffect, useState } from "react";
import axios from "axios";
import User from "./user";
import { useLocation } from "react-router-dom";

export default function Users() {
    const [username, setUsername] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const {state}=useLocation();

    const filteredUsers = users.filter((user) => {
        if (username.trim() === "") {
        return true; // Show every user
    }

        const search = username.toLowerCase();

        const fullName =
            `${user.firstName} ${user.lastName}`.toLowerCase();

        return (
            fullName.includes(search) ||
            user.username.toLowerCase().includes(search)
        );
    });


    useEffect(() => {


        async function getUsers() {
            try {
                const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/user/all`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    }
                });

                setUsers(response.data.users);
            } catch (e) {
                console.error(e);

            } finally {
                setLoading(false);
            }
        }

        getUsers();
    }, [])

    return (
        <div className="w-full flex  flex-col justify-left">
            <div className="px-2 font-bold">
                Users
            </div>
            <input
                placeholder="Search Users..."
                type="text"
                onChange={(e) => { setUsername(e.target.value) }}
                className="border mx-2 rounded-sm p-1"
            ></input>
            <div>
                {filteredUsers.map((user) => (<User key={user._id} user={user}></User>))}
            </div>

        </div>
    );
}
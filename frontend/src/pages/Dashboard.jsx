import { useLocation } from "react-router-dom";
import AppBar from "../components/AppBar";
import Balance from "../components/Balance";
import Users from "../components/UserComponent";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function getUser() {
            const response = await axios.get(
                `${import.meta.env.VITE_BACKEND_URL}/api/v1/user/me`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            setUser(response.data);
        }

        getUser();

    }, []);
    if (!user) {
        return <div>Loading...</div>;
    }


    return (
        <div className="bg-white w-screen h-screen">
            <AppBar username={user.username} firstName={user.firstName} ></AppBar>
            <Balance></Balance>
            <Users></Users>

        </div>
    )
}
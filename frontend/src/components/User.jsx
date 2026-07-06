import { useNavigate } from "react-router-dom";
import Button from "./Button";


export default function User({ user }) {
    const navigate = useNavigate();

    return (
        <div className="flex justify-between items-center py-3 shadow p-2 m-2">
            <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-200 flex justify-center items-center font-bold">
                    {user.firstName[0].toUpperCase()}
                </div>

                <div className="ml-3">
                    <div className="font-semibold">
                        {user.firstName} {user.lastName}
                    </div>

                    <div className="text-sm text-gray-500">
                        @{user.username}
                    </div>
                </div>
            </div>

            <button
              className="p-2 text-white bg-gray-800 hover:bg-gray-900 rounded-lg text-sm me-2 mb-2"
                
                onClick={() =>
                    navigate("/send", {
                        state: {
                            username: user.username,
                            firstName: user.firstName,
                            lastName: user.lastName
                        }
                    })
                }
            >Send Money</button>
        </div>
    );
}
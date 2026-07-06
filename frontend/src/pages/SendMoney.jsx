import { useLocation, useNavigate } from "react-router-dom"
import Heading from "../components/Heading";
import InputBox from "../components/InputBox";
import { useState } from "react";
import axios from "axios";

export default function SendMoney() {
    const { state } = useLocation();
    if (!state) {
        return <div>User not found</div>;
    }
    const [amount, setAmount] = useState("");
    const navigate = useNavigate();

    async function sendMoney() {
        try {

            if (!amount || Number(amount) <= 0) {
    alert("Please enter a valid amount");
    return;
}

            const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/account/transfer`,
                {
                    amount: Number(amount),
                    to: state.username
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    }

                });

            alert("Transfer Successful!");
            navigate("/dashboard");


        } catch (e) {
            console.error(e);
            if (e.response) {
                alert(e.response.data.message);
            } else {
                alert("Something went wrong");
            }

        }
    }


    return (
        <div className="bg-white w-screen h-screen flex justify-center items-center">
            <div className="flex flex-col  border-1 h-min  max-w-md p-4 space-y-8 w-96 bg-white shadow-lg rounded-lg">
                <Heading label={"Send Money"}></Heading>

                <div className="flex">
                    <div className="bg-green-400 text-white rounded-full w-10 h-10 flex justify-center items-center text-2xl">
                        {state.firstName[0]}
                    </div>
                    <div className="ml-3">
                        <div className="font-bold text-lg">
                            {state.firstName} {state.lastName}
                        </div>

                        <div className="text-gray-500 text-sm">
                            @{state.username}
                        </div>
                    </div>
                </div>
                <InputBox
                    label={"Amount (in Rs)"}
                    onChange={(e) => { setAmount(e.target.value) }}
                    placeholder={" Enter amount"}
                    type={"number"}
                ></InputBox>

                <button
                    className="bg-green-400 text-white rounded-md w-full p-2 mb-4"
                    onClick={sendMoney}
                >Initiate Transfer</button>

            </div>
        </div>
    )
}
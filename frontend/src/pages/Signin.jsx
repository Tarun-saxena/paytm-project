import Heading from "./../components/Heading.jsx";
import SubHeading from "./../components/SubHeading.jsx";
import InputBox from "./../components/InputBox.jsx";
import Button from "./../components/Button.jsx";
import BottomWarning from "./../components/BottomWarning.jsx";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signin() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSignin = async () => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/v1/user/signin`,
                {
                    username,
                    password,
                }
            );

            localStorage.setItem("token", response.data.token);
            navigate("/dashboard");


        } catch (error) {
            console.error(error);

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Something went wrong");
            }
        }
    };

    return (
        <div className="bg-gray-600 w-screen h-screen flex justify-center items-center">
            <div className="bg-white w-96 p-6 rounded-lg shadow-lg">
                <Heading label="Sign In" />
                <SubHeading label="Enter your icredenyials to access your account" />

                <InputBox
                    label="Username"
                    placeholder="johndoe"
                    type="text"
                    onChange={(e) => setUsername(e.target.value)}
                />

                <InputBox
                    label="Password"
                    placeholder="Enter your password"
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button
                    label="Sign Up"
                    onClick={handleSignin}
                />

                <BottomWarning
                    label="Dont't have an account?"
                    linkText="SignUp"
                    to="/signup"
                />
            </div>
        </div>
    );
}
import Heading from "./../components/Heading.jsx";
import SubHeading from "./../components/SubHeading.jsx";
import InputBox from "./../components/InputBox.jsx";
import Button from "./../components/Button.jsx";
import BottomWarning from "./../components/BottomWarning.jsx";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async () => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/v1/user/signup`,
                {
                    username,
                    firstName,
                    lastName,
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
                <Heading label="Sign Up" />
                <SubHeading label="Enter your information to create an account" />

                <InputBox
                    label="Username"
                    placeholder="johndoe"
                    type="text"
                    onChange={(e) => setUsername(e.target.value)}
                />

                <InputBox
                    label="First Name"
                    placeholder="John"
                    type="text"
                    onChange={(e) => setFirstName(e.target.value)}
                />

                <InputBox
                    label="Last Name"
                    placeholder="Doe"
                    type="text"
                    onChange={(e) => setLastName(e.target.value)}
                />

                <InputBox
                    label="Password"
                    placeholder="Enter your password"
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button
                    label="Sign Up"
                    onClick={handleSignup}
                />

                <BottomWarning
                    label="Already have an account?"
                    linkText="Login"
                    to="/signin"
                />
            </div>
        </div>
    );
}
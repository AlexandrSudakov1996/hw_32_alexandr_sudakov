import { useState } from "react";
import { loginUser } from "../api/api.ts";

type LoginFormProps = {
    onSuccess: (token: string) => void;
};

const LoginForm = ({ onSuccess }: LoginFormProps) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        const token = await loginUser(username, password);
        if (token) {
            localStorage.setItem("token", token);
            onSuccess(token);
        } else {
            alert("Login failed");
        }
    };

    return (
        <div className="login-form">
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={handleLogin}>Submit</button>
        </div>
    );
};

export default LoginForm;
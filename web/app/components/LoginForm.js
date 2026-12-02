"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
    const router = useRouter();
    const [error, setError] = useState("");

    const handleLogin = async (event) => {
        event.preventDefault();

        const form = event.target;
        const email = form.loginEmail.value;
        const password = form.loginPassword.value;

        setError("");
        
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({email,password})
        });

        const data = await response.json();

        if (!response.ok) {
            setError(
                data.error?.message ??
                "Login failed"
            );
            return;
        }
        router.push("/clues");
    };

    return (
        <section className="auth-page">
            <div className="auth-card">

                <h1 className="login-title">
                    Welcome Back, Detective
                </h1>

                <form id="loginForm" className="login-form" onSubmit={handleLogin}>
                    {/*<label htmlFor="loginUsername" className="login-username-label"> Detective Username</label>

                    <input 
                        id="loginUsername"
                        name="loginUsername"
                        className="login-username-input"
                        type="text"
                        placeholder="Enter username"
                        required
                    /> */}

                    <label htmlFor="loginEmail">Email Address</label>
                    
                    <input
                        id="loginEmail"
                        name="loginEmail"
                        type="email"
                        placeholder="Enter email address"
                        required
                    />

                    <label htmlFor="loginPassword" className="login-password-label"> Password</label>

                    <input 
                        id="loginPassword"
                        name="loginPassword"
                        className="login-password-input"
                        type="password"
                        placeholder="Enter password"
                        required
                    />

                    <button id="loginButton"
                        type="submit"
                        className="login-button"
                    >
                        Login
                    </button>

                </form>

                {error && (<p className="auth-error">{error}</p>)}

                <div className="auth-project">
                    The Curator's Last Shift
                </div>
            </div>
        </section>
    );
}
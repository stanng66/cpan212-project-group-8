"use client";

import { useRouter } from "next/navigation";

export default function LoginForm() {
    const router = useRouter();
    const handleLogin = (event) => {
        event.preventDefault();
        router.push("/clues");
    };

    return (
        <section className="auth-page">
            <div className="auth-card">

                <h1 className="login-title">
                    Welcome Back, Detective
                </h1>

                <form id="loginForm" className="login-form" onSubmit={handleLogin}>
                    <label htmlFor="loginUsername" className="login-username-label"> Detective Username</label>

                    <input 
                        id="loginUsername"
                        name="loginUsername"
                        className="login-username-input"
                        type="text"
                        placeholder="Enter username"
                        required
                    />

                    <label htmlFor="registerEmail">Email Address</label>
                    
                    <input
                        id="registerEmail"
                        name="registerEmail"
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

                <div className="auth-project">
                    The Curator's Last Shift
                </div>
            </div>
        </section>
    );
}
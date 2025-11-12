const { useState } = React;

function App() {
    const [view, setView] = useState("signup");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [user, setUser] = useState("");

    const handleSignup = () => {
        if (!email || !password) return alert("Please enter all fields");
        setUser(email);
        setView("home");
    };

    const handleLogin = () => {
        if (!email || !password) return alert("Please enter all fields");
        setUser(email);
        setView("home");
    };

    const handleLogout = () => {
        setUser("");
        setEmail("");
        setPassword("");
        setView("login");
    };

    return (
        <div className="gym-container">
            {view === "signup" && (
                <>
                    <h1 className="gym-title">GYM VAULT</h1>
                    <p className="gym-subtitle">TRAIN HARD • STAY STRONG</p>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="gym-btn" onClick={handleSignup}>
                        SIGN UP
                    </button>
                    <p className="gym-bottom-text">
                        Already have an account?{" "}
                        <a onClick={() => setView("login")}>Login</a>
                    </p>
                </>
            )}

            {view === "login" && (
                <>
                    <h1 className="gym-title">GYM VAULT</h1>
                    <p className="gym-subtitle">TRAIN HARD • STAY STRONG</p>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="gym-btn" onClick={handleLogin}>
                        LOGIN
                    </button>
                    <p className="gym-bottom-text">
                        Don’t have an account?{" "}
                        <a onClick={() => setView("signup")}>Sign Up</a>
                    </p>
                </>
            )}

            {view === "home" && (
                <div className="home-container">
                    <h1 className="gym-title">Welcome, Champ!</h1>
                    <p className="gym-subtitle">You're logged in as {user}</p>

                    <div className="home-card">
                        <h2>🏋️ TRAINING DASHBOARD</h2>
                        <p>Track your progress, stay consistent, and grow stronger every day.</p>
                        <div className="home-buttons">
                            <button className="gym-btn small">My Workouts</button>

                        </div>
                    </div>

                    <button className="gym-btn logout" onClick={handleLogout}>
                        LOG OUT
                    </button>
                </div>
            )}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

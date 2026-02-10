import "./Header.css";
import { useNavigate } from "react-router-dom";

export default function Header({ dialogRef, setIsDark, isDark, currPage }) {
    const navigate = useNavigate();

    async function handleThemeChange() {
        try {
            const res = await fetch("http://localhost:3000/isDark", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isDark: !isDark }),
            });

            if (!res.ok) {
                const text = await res.text();
                throw new Error(`Server ${res.status}: ${text}`);
            }

            const data = await res.json();
            const newIsDark = typeof data === "boolean" ? data : (data.isDark ?? data);
            setIsDark(Boolean(newIsDark));
        } catch (err) {
            console.error("Update xato:", err);
        }
    }

    function handleLogOut() {
        localStorage.removeItem("loginConf");
        navigate(0);
    }

    return (
        <header style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}}>
            <h1>Lead and Course Manager</h1>
            <button onClick={() => navigate("registration")}>Register</button>
            {!localStorage.getItem("loginConf") ? (
                <button onClick={() => navigate("login")}>Log In</button>
            ) : (
                <button onClick={handleLogOut}>Log Out</button>
            )}
            <div className="header__btn__con">
                <div className="header__checkbox__con">
                    <h3>Dark Theme:</h3>
                    <label className="switch">
                        <input onChange={() => handleThemeChange()} checked={isDark} type="checkbox" />
                        <span className="slider round"></span>
                    </label>
                </div>
                {currPage && (
                    <button
                        style={isDark ? { backgroundColor: "white", color: "black" } : {}}
                        onClick={() => dialogRef.current.showModal()}
                    >
                        <h2>Add {currPage.msg}</h2>
                    </button>
                )}
            </div>
        </header>
    );
}

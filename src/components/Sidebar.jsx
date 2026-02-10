import { useContext } from "react";
import "./Sidebar.css";
import { ThemeContext } from "../context";
import { Link, useNavigate } from "react-router-dom";

export default function Sidebar({ setCurrPage }) {
    const navigate = useNavigate();
    const isDark = useContext(ThemeContext);
    return (
        <aside style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}}>
            <button
                style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}}
                onClick={() => {
                    navigate("/leads");
                    setCurrPage({ page: "leads", msg: "lead" });
                }}
            >
                Leads
            </button>
            <button
                style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}}
                onClick={() => {
                    navigate("/courses");
                    setCurrPage({ page: "courses", msg: "course" });
                }}
            >
                Courses
            </button>
            <button
                style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}}
                onClick={() => {
                    navigate("/settings");
                    setCurrPage(null);
                }}
            >
                Settings
            </button>
            <button
                style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}}
                onClick={() => {
                    navigate("/profile");
                    setCurrPage(null);
                }}
            >
                Profile
            </button>
        </aside>
    );
}

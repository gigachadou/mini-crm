import { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context";

export default function ErrorPage() {
    const isDark = useContext(ThemeContext);
    console.log("Here: " + isDark);
    return (
        <div style={isDark ? { color: "white" } : {}}>
            <h1>OoooopS! Wrong turn.</h1>
            <Link to={"/"}>Head back</Link>
        </div>
    );
}

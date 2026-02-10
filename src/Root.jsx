import { useEffect, useReducer, useRef, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { ThemeContext } from "./context";
import { Outlet, useNavigate } from "react-router-dom";
import { reducerForAPICalls } from "./utils/apiCalls";

function Root() {
    const [currPage, setCurrPage] = useState(null);
    const [leads, dispatchLeads] = useReducer(reducerForAPICalls, []);
    const [courses, setCourses] = useReducer(reducerForAPICalls, []);
    const [isDark, setIsDark] = useState(false);
    const dialogRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!localStorage.getItem("loginConf")) navigate("registration");
    }, []);

    useEffect(() => {
        if (isDark) {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
    }, [isDark]);

    useEffect(() => {
        fetch("http://localhost:3000/isDark")
            .then((res) => res.json())
            .then((data) => setIsDark(data.isDark))
            .catch((err) => console.error("isDark fetch error:", err));
    }, []);
    // console.log("Again: " + isDark);
    return (
        <ThemeContext value={isDark}>
            <Header dialogRef={dialogRef} setIsDark={setIsDark} isDark={isDark} currPage={currPage} />
            <div className="content">
                <Sidebar currPage={currPage} setCurrPage={setCurrPage} />
                <main style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}} className="main">
                    <Outlet
                        context={{
                            isDark,
                            setIsDark,
                            dialogRef,
                            leads,
                            dispatchLeads,
                            courses,
                            setCourses,
                        }}
                    />
                </main>
            </div>
        </ThemeContext>
    );
}

export default Root;

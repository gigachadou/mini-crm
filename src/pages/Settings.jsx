import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings() {
    const navigate = useNavigate();
    useEffect(() => {
        if (!localStorage.getItem("loginConf")) navigate("/registration");
    }, []);
    return <div>Settings</div>;
}

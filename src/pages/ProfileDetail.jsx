import { useNavigate } from "react-router-dom";

export default function ProfileDetail() {
    const DATA = JSON.parse(localStorage.getItem("loginConf")).user;
    const formattedDate = new Date(Number(DATA.id)).toLocaleString("uz-UZ");
    const navigate = useNavigate();
    return (
        <div>
            <h3>Profile details:</h3>
            {Object.entries(DATA).map(([key, value]) => {
                if (key === "id") return;
                return (
                    <h3 key={key}>
                        {key.charAt(0).toUpperCase() + key.slice(1)}: {value}
                    </h3>
                )
            })}
            <h3>Date added: {formattedDate}</h3>
            <button onClick={() => navigate(-1)} style={{ padding: "8px", borderRadius: "8px", fontSize: "1em" }}>
                Back
            </button>
        </div>
    )
}
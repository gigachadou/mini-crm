import { useContext, useEffect, useState } from "react";
import "./Leads.css";
import LeadDialog from "./LeadDialog";
import { ThemeContext } from "../context";
import { Link, useNavigate, useOutletContext } from "react-router-dom";

export default function Leads() {
    const { leads, dispatchLeads, dialogRef } = useOutletContext();
    const navigate = useNavigate();


    useEffect(() => {
        if (!localStorage.getItem("loginConf")) navigate("/registration");
        else {
            const userId = JSON.parse(localStorage.getItem("loginConf")).user.id;
            const accessToken = JSON.parse(localStorage.getItem("loginConf")).accessToken;
            fetch(`http://localhost:3000/leads?userId=${userId}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            })
                .then((res) => res.json())
                .then((data) => dispatchLeads({ type: "SET_DATA", payload: data }))
                .catch((err) => console.error("Leads fetch error:", err));
        }
    }, []);

    const [isOnEdit, setOnEdit] = useState(null);
    const isDark = useContext(ThemeContext);

    if (!leads.length) {
        return (
            <>
                <LeadDialog dialogRef={dialogRef} dispatchLeads={dispatchLeads} lead={null} setOnEdit={setOnEdit} />
                <div style={isDark ? { backgroundColor: "#2e2e2e", color: "white" } : {}} className="leads__message">
                    No leads yet...
                </div>
            </>
        );
    }

    function handleEdit(lead) {
        setOnEdit(lead);
        if (dialogRef.current) {
            dialogRef.current.showModal();
        }
    }

    return (
        <div style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}}>
            <LeadDialog dialogRef={dialogRef} dispatchLeads={dispatchLeads} lead={isOnEdit} setOnEdit={setOnEdit} />
            <table style={isDark ? { backgroundColor: "#1e1e1e", color: "white" } : {}}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Course</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {leads.map((lead) => (
                        <tr key={lead.id}>
                            <td onClick={() => navigate(`/leads/${lead.id}`)}>{lead.name}</td>
                            <td onClick={() => navigate(`/leads/${lead.id}`)}>{lead.phone}</td>
                            <td>{lead.course}</td>
                            <td>{lead.status}</td>
                            <td>
                                <div className="actions">
                                    <button className="btn" onClick={() => handleEdit(lead)}>
                                        <i className="fa-solid fa-pen"></i>
                                    </button>
                                    <button
                                        className="btn"
                                        onClick={() => {
                                            fetch(`http://localhost:3000/leads/${lead.id}`, { method: "DELETE" })
                                                .then((res) => {
                                                    if (!res.ok) throw new Error("Server error");
                                                    dispatchLeads({
                                                        type: "DELETE",
                                                        payload: lead.id,
                                                    });
                                                })
                                                .catch((err) => alert("Delete xato:", err.message));
                                        }}
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

import { useState, useContext, useEffect } from "react";
import { ThemeContext } from "../context";
import "./LeadDialog.css";

export default function LeadDialog({ dialogRef, dispatchLeads, lead, setOnEdit, onCourse, setCourses, editingCourse }) {
    const ON_LEADS_DIALOG_FORM = {
        name: "",
        phone: "",
        course: "",
        status: "Ongoing",
    };
    const ON_COURSES_DIALOG_FORM = { title: "", mentor: "", fee: "" };
    const [form, setForm] = useState(!onCourse ? ON_LEADS_DIALOG_FORM : ON_COURSES_DIALOG_FORM);
    const [warningMsg, setWarningMsg] = useState("");
    const isDark = useContext(ThemeContext);

    useEffect(() => {
        if (lead) setForm(lead);
        else if (editingCourse) setForm(editingCourse);
    }, [lead, editingCourse]);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e, branch) {
        e.preventDefault();
        console.log("Branch: " + branch);

        for (const key in form) {
            if (!form[key]) {
                for (const key in form) {
                    console.log(key + ": " + form[key]);
                }
                setWarningMsg("All fields must be filled!");
                return;
            }
        }
        setWarningMsg("");

        if (lead) {
            fetch(`http://localhost:3000/${branch}/${form.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            })
                .then((res) => {
                    if (!res.ok) throw new Error("Server xatosi");
                    return res.json();
                })
                .then((data) => {
                    if (branch == "leads") {
                        dispatchLeads({ type: "EDIT", payload: data });
                        setOnEdit(null);
                        setForm(ON_LEADS_DIALOG_FORM);
                        setWarningMsg("");
                    }
                })
                .catch((err) => alert("Update xato:", err.message));
        } else {
            const newData =
                branch === "leads"
                    ? { ...form, status: "Ongoing", id: String(Date.now()) }
                    : { ...form, id: String(Date.now()) };

            fetch(`http://localhost:3000/${branch}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newData),
            })
                .then((res) => {
                    if (!res.ok) throw new Error("Server xatosi");
                    return res.json();
                })
                .then((data) => {
                    if (branch == "leads") {
                        dispatchLeads({ type: "ADD", payload: data });
                        setForm(ON_LEADS_DIALOG_FORM);
                    } else {
                        setCourses({ type: "ADD", payload: data });
                        setForm(ON_COURSES_DIALOG_FORM);
                    }
                    setWarningMsg("");
                })
                .catch((err) => alert("Create xato:", err.message));
        }
        dialogRef.current.close();
    }

    function handleClose() {
        setForm(onCourse ? ON_COURSES_DIALOG_FORM : ON_LEADS_DIALOG_FORM);
        setWarningMsg("");
        setOnEdit && setOnEdit(null);
        dialogRef.current.close();
    }

    if (onCourse) {
        return (
            <dialog ref={dialogRef} style={isDark ? {} : {}}>
                <form onSubmit={(e) => handleSubmit(e, "courses")}>
                    {warningMsg && <div style={{ color: "red" }}>{warningMsg}</div>}
                    <div>
                        <label>
                            Title:
                            <input type="text" name="title" value={form.title} onChange={handleChange} />
                        </label>
                    </div>
                    <div>
                        <label>
                            Name:
                            <input type="text" name="mentor" value={form.mentor} onChange={handleChange} />
                        </label>
                    </div>
                    <div>
                        <label>
                            Fee:
                            <input type="number" name="fee" value={form.fee} onChange={handleChange} />
                        </label>
                    </div>
                    <div className="dialog__btnContainer">
                        <button type="button" onClick={handleClose}>
                            Close
                        </button>
                        <button type="submit">{editingCourse ? "Save" : "Add"}</button>
                    </div>
                </form>
            </dialog>
        );
    }

    return (
        <dialog ref={dialogRef}>
            <form onSubmit={(e) => handleSubmit(e, "leads")}>
                <h2>{lead ? "Edit Lead" : "Add Lead"}</h2>
                {warningMsg && <div style={{ color: "red" }}>{warningMsg}</div>}
                <div>
                    <label>
                        Name:
                        <input type="text" name="name" value={form.name} onChange={handleChange} />
                    </label>
                </div>
                <div>
                    <label>
                        Phone:
                        <input type="text" name="phone" value={form.phone} onChange={handleChange} />
                    </label>
                </div>
                <div>
                    <label>
                        Course:
                        <input type="text" name="course" value={form.course} onChange={handleChange} />
                    </label>
                </div>
                {lead && (
                    <div>
                        <label>
                            Status:
                            <select name="status" value={form.status} onChange={handleChange}>
                                <option value="Ongoing">Ongoing</option>
                                <option value="Finished">Finished</option>
                            </select>
                        </label>
                    </div>
                )}
                <div className="dialog__btnContainer">
                    <button type="button" onClick={handleClose}>
                        Close
                    </button>
                    <button type="submit">{lead ? "Save" : "Add"}</button>
                </div>
            </form>
        </dialog>
    );
}

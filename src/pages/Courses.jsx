import { useNavigate, useOutletContext } from "react-router-dom";
import LeadDialog from "./LeadDialog";
import useDialog from "../useDialog";
import { useEffect } from "react";

export default function Courses() {
    const { courses, setCourses, dialogRef } = useOutletContext();
    const { showDialog, DialogComponent } = useDialog();
    const navigate = useNavigate();

    useEffect(() => {
        if (!localStorage.getItem("loginConf")) navigate("/registration");
        else {
            const userId = JSON.parse(localStorage.getItem("loginConf")).user.id;
            const accessToken = JSON.parse(localStorage.getItem("loginConf")).accessToken;
            fetch(`http://localhost:3000/courses?userId=${userId}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            })
                .then((res) => res.json())
                .then((data) => {console.log(data); setCourses({ type: "SET_DATA", payload: data })})
                .catch((err) => console.error("Courses fetch error:", err));
        };
    }, []);



    async function handleDelete(course) {
        try {
            const result = await showDialog("Do you want to delete this data?");
            if (!result) {
                alert("Denied");
                return;
            }
            const res = await fetch(`http://localhost:3000/courses/${course.id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Server error");
            setCourses({ type: "DELETE", payload: course.id });
        } catch (err) {
            alert("Delete error: " + err.message);
        }
    }

    return (
        <div className="coursesContainer">
            <LeadDialog dialogRef={dialogRef} onCourse={true} setCourses={setCourses} />
            <DialogComponent />
            {courses.map((course) => (
                <div key={course.id} className="courseCard">
                    <li
                        onClick={() => {
                            navigate(`courses/${course.id}`);
                        }}
                    >
                        {course.title}
                    </li>
                    <li
                        onClick={() => {
                            navigate(`courses/${course.id}`);
                        }}
                    >
                        {course.mentor}
                    </li>
                    <li
                        onClick={() => {
                            navigate(`courses/${course.id}`);
                        }}
                    >
                        {course.fee}
                    </li>
                    <button className="btn" onClick={() => handleDelete(course)}>
                        <i className="fa-solid fa-trash"></i>
                    </button>
                </div>
            ))}
        </div>
    );
}

import { useNavigate, useOutletContext, useParams } from "react-router-dom";

export default function CoursesDetail() {
    const { courses } = useOutletContext();

    const { id } = useParams();
    const navigate = useNavigate();

    const object = courses.find((l) => l.id === id);

    if (!object) {
        return (
            <div>
                <h1>Course not found</h1>
                <button onClick={() => navigate(-1)}>Back</button>
            </div>
        );
    }

    const formattedDate = new Date(Number(object.id)).toLocaleString("uz-UZ");

    return (
        <div>
            <h3>Details:</h3>
            {Object.entries(object).map(([key, value]) => (
                <h3 key={key}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}: {value}
                </h3>
            ))}
            <h3>Date added: {formattedDate}</h3>
            <button onClick={() => navigate(-1)} style={{ padding: "8px", borderRadius: "8px", fontSize: "1em" }}>
                Back
            </button>
        </div>
    );
}

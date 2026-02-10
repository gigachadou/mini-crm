import { useContext, useState } from "react";
import "./useDialog.css";
import { ThemeContext } from "./context";

export default function useDialog() {
    const [dialogState, setDialogState] = useState({
        open: false,
        message: "",
        resolve: null,
    });

    const isDark = useContext(ThemeContext);

    const showDialog = (message) => {
        return new Promise((resolve) => {
            setDialogState({ open: true, message, resolve });
        });
    };

    const handleClose = (result) => {
        if (dialogState.resolve) dialogState.resolve(result);
        setDialogState({ ...dialogState, open: false, resolve: null });
    };

    const DialogComponent = () =>
        dialogState.open ? (
            <div className="dialog-overlay">
                <div
                    style={isDark ? { color: "white", backgroundColor: "black" } : {}}
                    className="dialog-box dialog__btnContainer"
                >
                    <p>{dialogState.message}</p>
                    <button onClick={() => handleClose(true)}>Yes</button>
                    <button onClick={() => handleClose(false)}>No</button>
                </div>
            </div>
        ) : null;

    return { showDialog, DialogComponent };
}

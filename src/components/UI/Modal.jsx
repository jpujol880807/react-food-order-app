import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({ children, open, className = '', onClose }) {
    const dialog = useRef();
    useEffect(() => {
        const el = dialog.current;
        if (!el) return;

        if (open) {
            if (!el.open) el.showModal();
        } else {
            if (el.open) el.close();
            // If you use popover anywhere, guard it:
            // if (el.hidePopover && el.matches(":popover-open")) el.hidePopover();
        }
    }, [open]);

    return createPortal(
        <dialog ref={dialog} className={`modal ${className}`} onClose={onClose}>
            {children}
        </dialog>,
        document.getElementById("modal")
    );
}
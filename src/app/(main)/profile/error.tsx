"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="card" style={{ padding: 40, textAlign: "center" }}>
            <h2 className="title-m" style={{ marginBottom: 16 }}>Algo salió mal</h2>
            <p style={{ marginBottom: 20 }}>No pudimos cargar el perfil.</p>
            <button
                className="btn btn-primary"
                onClick={() => reset()}
            >
                Intentar de nuevo
            </button>
        </div>
    );
}

import React from "react";

function NotFound() {
    return (
        <div className="container p-4 text-center mb-4">
            <h2 className="mb-4" style={{ fontSize: "1.6rem", color: "rgba(0, 0, 0, 0.73)" }}>404 Not Found</h2>
            <p className="fs-6 text-muted">Sorry, the page that you are looking for does not exist.</p>
        </div>
    );
}

export default NotFound;
import React from "react";

function OpenAccount() {
    return (
        <div className="container p-4 text-center mb-4">
            <h2 className="mb-4" style={{ fontSize: "1.6rem", color: "rgba(0, 0, 0, 0.73)" }}>Open a Zerodha account</h2>
            <p className="fs-6 text-muted">Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
            <button className="px-4 py-2 btn btn-primary fs-5 mt-3">Sign up for free</button>
        </div>
    );
}

export default OpenAccount;
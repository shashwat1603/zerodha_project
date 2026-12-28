import React from "react";

function Pricing() {
    return (
        <div className="container p-4">
            <div className="row p-4">
                <div className="col-md-5">
                    <h2 className="mb-3" style={{ fontSize: "1.6rem", color: "rgba(0, 0, 0, 0.73)" }}>
                        Unbeatable pricing
                    </h2>
                    <p className="fs-6 text-muted">
                        We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.
                    </p>
                    <a href="#" className="fs-6" style={{ textDecoration: "none" }}>
                        See pricing <i className="fa-solid fa-arrow-right"></i>
                    </a>
                </div>

                <div className="col-md-7 mt-4">
                    <div className="row text-center">
                        <div className="col-4">
                            <img src="media/images/pricing-eq.svg" alt="₹0" style={{ width: "60%" }} />
                            <p className="text-muted small mb-0">Free account</p>
                            <p className="text-muted small">opening</p>
                        </div>

                        <div className="col-4">
                            <img src="media/images/pricing-eq1.svg" alt="₹0" style={{ width: "60%" }} />
                            <p className="text-muted small mb-0">Free equity delivery</p>
                            <p className="text-muted small">and direct mutual funds</p>
                        </div>

                        <div className="col-4">
                            <img src="media/images/pricing-eq2.svg" alt="₹20" style={{ width: "60%" }} />
                            <p className="text-muted small mb-0">Intraday and</p>
                            <p className="text-muted small">F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;

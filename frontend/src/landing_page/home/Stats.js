import React from "react";

function Stats() {
    return (
        <div className="container mt-5 p-4">
            <div className="row align-items-center p-4">
                <div className="col-md-6 mb-4 mb-md-0 p-4">
                    <h2 className="mb-5" style={{ fontSize: "1.6rem", color: "rgba(0, 0, 0, 0.73)" }}>
                        Trust with confidence
                    </h2>

                    <h3 style={{ fontSize: "1.3rem", color: "rgba(0, 0, 0, 0.73)" }}>Customer-first always</h3>
                    <p className="fs-6 text-muted">
                        That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments and contribute to 15% of daily retail exchange volumes in India.
                    </p>

                    <h3 style={{ fontSize: "1.3rem", color: "rgba(0, 0, 0, 0.73)" }}>No spam or gimmicks</h3>
                    <p className="fs-6 text-muted">
                        No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.
                    </p>

                    <h3 style={{ fontSize: "1.3rem", color: "rgba(0, 0, 0, 0.73)" }}>The Zerodha universe</h3>
                    <p className="fs-6 text-muted">
                        Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
                    </p>

                    <h3 style={{ fontSize: "1.3rem", color: "rgba(0, 0, 0, 0.73)" }}>Do better with money</h3>
                    <p className="fs-6 text-muted">
                        With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.
                    </p>
                </div>

                <div className="col-md-6 text-center">
                    <img
                        src="media/images/trustImage.png"
                        alt="Zerodha trust illustration"
                        className="img-fluid mb-4 mt-4"
                    />
                    <a href="#" className="mx-3 fs-6" style={{textDecoration:"none"}}>Explore our products <i className="fa-solid fa-arrow-right"></i> </a>
                    &nbsp; &nbsp; &nbsp;
                    <a href="#" className="fs-6" style={{textDecoration:"none"}}>Try Kite demo <i className="fa-solid fa-arrow-right"></i> </a>
                </div>
            </div>

            <div className="text-center mt-4">
                <img
                    src="media/images/press-logos.png"
                    alt="Press mentions logos"
                    className="img-fluid"
                    style={{ maxWidth: "100%", height: "auto" }}
                />
            </div>
        </div>
    );
}

export default Stats;

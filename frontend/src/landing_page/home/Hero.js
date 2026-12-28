import React from "react";

function Hero() {
    return (
        <div className="container p-4 text-center mb-4">
            <div className="row justify-content-center">
                <div className="col-auto">
                    <img
                        src="/media/images/homeHero.png"
                        alt="Hero Image"
                        style={{ width: "700px", height: "auto" }}
                        className="mb-5"
                    />
                </div>
            </div>
            <h1 className="mt-3 fs-3 mb-2" style={{ color: "rgba(0, 0, 0, 0.73)" }}>Invest in everything</h1>
            <p className="fs-5">Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
            <button className="px-4 py-2 btn btn-primary fs-5 mt-3">Sign up for free</button>
        </div>
    );
}

export default Hero;

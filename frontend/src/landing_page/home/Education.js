import React from "react";

function Education() {
    return (
        <div className="container p-4">
            <div className="row">
                <div className="col-6">
                    <img src="media/images/educationImg.svg" style={{width:"90%"}}/>
                </div>
                <div className="col-6 mt-5">
                    <h3 className="mb-4" style={{ color: "rgba(0, 0, 0, 0.82)" }}>Free and open market education</h3>
                    <p className="fs-6 text-muted">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href="#" className="fs-6" style={{ textDecoration: "none" }}>
                        Varsity <i className="fa-solid fa-arrow-right"></i>
                    </a>
                    <p className="fs-6 text-muted mt-4">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href="#" className="fs-6" style={{ textDecoration: "none" }}>
                        TradingQ&A <i className="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Education;
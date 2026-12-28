import React from "react";

function Hero() {
    return (
        <section className="container-fluid" id="supportHero">
            <div className="p-3" id="supportWrapper">
                <h5 style={{fontSize:"22px"}}>Support Portal</h5>
                <a href="">Track Tickets</a>
            </div>
            <div className="row p-4">
                <div className="col-6 p-5">
                    <h1 className="fs-3 mb-4" style={{lineHeight:"1.3"}}>Search for an answer or browse help topics to create a ticket</h1>
                    <input className="mb-3" placeholder="Eg: How do I open my account, How do i activate F&O..."/> <br />
                    <a href="">Track account opening</a> &nbsp; &nbsp;
                    <a href="">Track segment activation</a> &nbsp; &nbsp;
                    <a href="">Intraday margins</a> &nbsp; &nbsp;
                    <a href="">Kite user manual</a> &nbsp; &nbsp;
                </div>
                <div className="col-6 p-5">
                    <h1 className="fs-3">Featured</h1>
                    <ol style={{lineHeight:"2"}}>
                        <li><a href="">Current Takeovers and Delisting - January 2024</a></li>
                        <li><a href="">Latest Intraday leverages - MIS & CO</a></li>
                    </ol>
                </div>
            </div>
        </section>
    );
}

export default Hero;
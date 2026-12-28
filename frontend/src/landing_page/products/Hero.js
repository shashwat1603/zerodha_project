import React from "react";

function Hero() {
    return (
        <div className="container text-center p-3 border-bottom mb-5">
            <h1 className="mt-5 fs-3 mb-3" style={{opacity:"0.85"}}>Zerodha Products</h1>
            <h3 className="fs-5 mb-3" style={{fontWeight:"400"}}>Sleek, modern, and intuitive trading platforms</h3>
            <p className="mb-5">Check out our <a href="" style={{textDecoration:"none"}}>investment offerings →</a></p>
        </div>
    );
}

export default Hero;
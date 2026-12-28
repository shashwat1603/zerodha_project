import React from "react";

function Universe() {
    return (
        <div className="container">
            <div className="row text-center" style={{marginLeft:"65px"}}>
                <h1 className="fs-4 mb-4" style={{opacity:"0.85"}}>The Zerodha Universe</h1>
                <p style={{fontSize:"17px"}}>Extend your trading and investment experience even further with our partner platforms</p>
                <div className="col-3 p-1 mt-5">
                    <img src="media/images/zerodhafundhouse.png" style={{width:"75%"}}/>
                    <p className="text-muted mt-3" style={{fontSize:"12.5px"}}>Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
                </div>
                <div className="col-1"></div>
                <div className="col-3 p-1 mt-5">
                    <img src="media/images/sensibull-logo.svg" style={{width:"90%"}}/>
                    <p className="text-muted mt-4" style={{fontSize:"12.5px"}}>Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.</p>
                </div>
                <div className="col-1"></div>
                <div className="col-3 p-1 mt-5">
                    <img src="media/images/tijori.svg" style={{width:"57%"}}/>
                    <p className="text-muted mt-3" style={{fontSize:"12.5px"}}>Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.</p>
                </div>
                <div className="col-3 p-1 mt-5">
                    <img src="media/images/streak-logo.png" style={{width:"60%"}}/>
                    <p className="text-muted mt-3" style={{fontSize:"12.5px"}}>Systematic trading platform that allows you to create and backtest strategies without coding.</p>
                </div>
                <div className="col-1"></div>
                <div className="col-3 p-1 mt-5">
                    <img src="media/images/smallcase-logo.png"/>
                    <p className="text-muted mt-3" style={{fontSize:"12.5px"}}>Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.</p>
                </div>
                <div className="col-1"></div>
                <div className="col-3 p-1 mt-5">
                    <img src="media/images/ditto-logo.png" style={{width:"57%"}}/>
                    <p className="text-muted mt-3" style={{fontSize:"12.5px"}}>Personalized advice on life and health insurance. No spam and no mis-selling.</p>
                </div>
                <div className="container p-4 text-center mb-4">
                    <button className="px-4 py-2 btn btn-primary fs-5 mt-3" style={{marginRight:"85px"}}>Sign up for free</button>
                </div>
            </div>
        </div>
    );
}

export default Universe;
import React from "react";

function RightSection({ imageURL, productName, productDescription, learnMore }) {
    return (
        <div className="container">
            <div className="row mt-5">
                <div className="col-5" style={{marginTop:"100px"}}>
                    <h1 className="mb-3" style={{fontSize:"26px", opacity:"0.8"}}>{productName}</h1>
                    <p className="text-muted" style={{fontSize:"17px", lineHeight:"1.8"}}>{productDescription}</p>
                    <div>
                        <a href={learnMore} style={{textDecoration:"none"}}>Learn more <i className="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
                <div className="col-7">
                    <img src={imageURL} style={{width:"95%"}}/>
                </div>
            </div>
        </div>
    );
}

export default RightSection;
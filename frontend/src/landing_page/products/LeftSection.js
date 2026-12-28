import React from "react";

function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return (
        <div className="container">
            <div className="row mt-5">
                <div className="col-5 p-5">
                    <img src={imageURL}/>
                </div>
                <div className="col-2"></div>
                <div className="col-5 p-5 mt-5">
                    <h1 className="mb-3" style={{fontSize:"26px", opacity:"0.8"}}>{productName}</h1>
                    <p className="text-muted" style={{fontSize:"17px", lineHeight:"1.8"}}>{productDescription}</p>
                    <div>
                        <a href={tryDemo} style={{textDecoration:"none"}}>Try demo <i className="fa-solid fa-arrow-right"></i></a>
                        <a href={learnMore} style={{textDecoration:"none", marginLeft:"100px"}}>Learn more <i className="fa-solid fa-arrow-right"></i></a>
                    </div>
                    <div className="mt-4">
                        <a href={googlePlay}><img src="media/images/google-play-badge.svg"/></a>
                        <a href={appStore}><img src="media/images/appstore-badge.svg" style={{marginLeft:"50px"}}/></a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
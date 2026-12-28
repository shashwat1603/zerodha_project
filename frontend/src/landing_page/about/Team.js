import React from "react";

function Team() {
    return (
        <div className="container">
            <div className="row p-4 align-items-center">
                <h1 className="text-center" style={{ fontSize: "1.7rem", color: "rgba(0, 0, 0, 0.71)"}}>People</h1>
            </div>
            <div className="row text-muted fs-6" style={{lineHeight:"1.8"}}>
                <div className="col-6 text-center mt-5">
                    <img src="media/images/myphoto.jpeg" style={{borderRadius:"100%", width:"53%", height:"60%"}}/>
                    <h4 className="mt-3" style={{fontSize:"20px"}}>Shashwat Roy</h4>
                    <h6 style={{fontSize:"15px"}}>Software Developer | Learner</h6>
                </div>
                <div className="col-6 pt-5 pb-2" style={{lineHeight:"2.1"}}>
                    <p>Hi, I'm <b>Shashwat Roy</b>, a passionate developer currently learning and building projects to strengthen my skills in full-stack web development.<br /> This Zerodha clone is a personal project built using React, React Router, and Bootstrap to better understand how professional trading platforms work and how clean, responsive user interfaces are developed. Through this project, I gained experience with routing, layout structuring, and replicating real-world design systems.<br /> I plan to further enhance this app by adding backend functionality and real-time data updates in the future. This project reflects my growth as a developer, and I’m always open to feedback and collaboration opportunities.</p>
                </div>
            </div>
        </div>
    );
}

export default Team;
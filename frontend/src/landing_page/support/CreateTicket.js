import React from "react";

function CreateTicket() {
    return (
        <div className="container">
            <div className="row p-5 mt-5 mb-5">
                <h1 className="fs-4">
                    To create a ticket, select a relevant topic
                </h1>
                <div className="col-4 p-5 mt-2 mb-2">
                    <div className="p-3">
                        <p style={{fontSize:"19.5px"}}><i class="fa-solid fa-circle-plus"></i> Account Opening</p>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Resident individual</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Minor</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Non Resident Indian (NRI)</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Company, Partnership, HUF and LLP</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Glossary</a> <br/>
                    </div>
                    <div className="p-3">
                        <p style={{fontSize:"19.5px", marginTop:"95px"}}><i class="fa-solid fa-indian-rupee-sign"></i> Funds</p>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Add money</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Withdraw money</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Add bank accounts</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>eMandates</a> <br/>
                    </div>
                </div>
                <div className="col-4 p-5 mt-2 mb-2">
                    <div className="p-3">
                        <p style={{fontSize:"19.5px"}}><i class="fa-solid fa-circle-user"></i> Your Zerodha Account</p>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Your Profile</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Account modification</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Client Master Report (CMR) and Depository Participant (DP)</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Nomination</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Transfer and conversion of securities</a> <br/>
                    </div>
                    <div className="p-3">
                        <p style={{fontSize:"19.5px", marginTop:"26px"}}><i class="fa-solid fa-circle-notch"></i> Console</p>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Portfolio</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Corporate actions</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Funds statement</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Reports</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Profile</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Segments</a> <br/>
                    </div>
                </div>
                <div className="col-4 p-5 mt-2 mb-2">
                    <div className="p-3">
                        <p style={{fontSize:"19.5px"}}><i class="fa-solid fa-layer-group"></i> Kite</p>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>IPO</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Trading FAQs</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Margin Trading Facility (MTF) and Margins</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Charts and orders</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Alerts and Nudges</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>General</a> <br/>
                    </div>
                    <div className="p-3">
                        <p style={{fontSize:"19.5px", marginTop:"63px"}}><i class="fa-solid fa-coins"></i> Coin</p>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Mutual funds</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>National Pension Scheme (NPS)</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Fixed Deposit (FD)</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Features on Coin</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>Payments and Orders</a> <br/>
                        <a href="" style={{textDecoration:"none", lineHeight:"2"}}>General</a> <br/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;
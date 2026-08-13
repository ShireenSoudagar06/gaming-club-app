import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

import SecurityService from "../../services/SecurityService";
import AdminLoggedInHeader from "../header/AdminLoggedInHeader";
import adminAppService from "../../services/AdminAppService";
function CollectionMonthly() {
    const initReport = {
        "footer":{"total":5000},
        "body" : [
            {"date":"01-May-2024","amount":120},
            {"date":"02-May-2024","amount":120}
        ], 
        "filter":{"month": new Date().toJSON().substring(0,7),
        "box" : new Date().toJSON().substring(0,7)
        }
};
const [report, setReport] =  useState(initReport);
const [username, setUsername] =  useState('');
const navigate = useNavigate();
const callToReadReport = async function(){
    const securityService = new SecurityService();        
    if(!securityService.isLoggedIn()){
        navigate("/login");
        return;
    }
    setUsername(securityService.getUser().username);
    const changeableReport = {...report};
    changeableReport.filter.month = changeableReport.filter.box;
    setReport(changeableReport)
    let axiosResponse;
    try{
        axiosResponse = await adminAppService.collectionsMonthly(report.filter.month);
    }
    catch(error){
        alert('Login Expired 1');
        securityService.doLogout();
        navigate("/login");
        return;
    }
    
    const json =  axiosResponse.data; 
    const report_body = [];
    for(let e of json.data){
        report_body.push({ date: e.date, amount: e.amount })
    }

    let queriedReport = {
        "footer": {...report.footer},
        body : report_body, 
         "filter":{...report.filter}
    }      
    queriedReport.footer.total = 0;
    for(let body_item of queriedReport.body){
        queriedReport.footer.total += body_item.amount;
    }
    setReport(queriedReport);
}

useEffect(() => { callToReadReport(); }, []);

const onTextChange = function(event){
    const changedReport = {...report};
    changedReport.filter[event.target.id] = event.target.value;
    setReport(changedReport);
}

const onQuery = function(event){
    callToReadReport();
}
const handleLogout = function(){
    navigate("/login");
}
    return(
        <>  <AdminLoggedInHeader  handleLogout={handleLogout} username={username}/>
            <div className="container">
                <h3>Monthly Date-Wise collections of the month {report.filter.month}</h3>
                <div class="container">
                    <div class="input-group mb-3">
                        <div class="input-group-prepend">
                            <span class="input-group-text" id="box-label">Month</span>
                        </div>
                        <input type="text" className="form-control" 
                        id="box" 
                        aria-label="box" aria-describedby="box-label"
                        value={report.filter.box} onChange={onTextChange}/>
                        <button className="btn btn-primary" onClick={onQuery}>Query</button>&nbsp;
                        <a className="btn btn-success" href="/admin/collections/yearly">Yearly month-wise collections</a>&nbsp;
                                            </div>
                </div>
                <table class="table table-stripped table-dark">
                <thead>
                    <tr>
                    <th scope="col">#</th>
                    <th scope="col">Date</th>
                    <th scope="col">Amount(Rs.)</th>
                    </tr>
                </thead>
                <tbody>
                    { report.body.map((body_item, index) => 
                    {
                        return (
                            <tr>
                                <th scope="row">{index + 1}</th>
                                <td>{body_item.date}</td>
                                <td>{body_item.amount}</td>
                            </tr>
                        );
                    } 
                    ) }    
                </tbody>
                <tfoot>
                    {report.body.length > 0 && <tr>
                        <th scope="col" colspan="2">Total</th>
                        <th scope="col">{report.footer.total}</th>
                        </tr>
                    }
                    {report.body.length === 0 && <tr>
                        <th scope="col" colspan="3">No Search Result</th>
                        </tr>
                    }
                </tfoot>
                </table>

            </div>
        </>
    );
}

export default CollectionMonthly;
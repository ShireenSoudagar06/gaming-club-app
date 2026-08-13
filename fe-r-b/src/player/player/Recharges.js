
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PlayerLoggedInHeader from "../header/PlayerLoggedInHeader";
import SecurityService from "../../services/SecurityService";
import playerAppService from "../../services/PlayerAppService";
function Recharges() { 
    const [recharges, setRecharges] =  useState([]);
    const [amount, setAmount] =  useState(0.0);
    const [username, setUsername] =  useState('');
    const navigate = useNavigate();

    const callToReadAllRecharges =  async function(){
        const securityService = new SecurityService();        
        if(!securityService.isLoggedIn()){
            navigate("/login");
            return;
        }
        const user = securityService.getUser();
        setUsername(user.name)
        let axiosResponse; 
        
        try{
        axiosResponse = await playerAppService.allRecharges(user.admin_id)
        }
        catch(error)
        {
            alert('Login Expired');
            securityService.doLogout();
            navigate("/login");
            return;
        } 
        const json =  axiosResponse.data; 
        
        if(!json.isLoggedIn) {
            alert('Login Expired');
            securityService.doLogout();
            navigate("/login");
            return;
        }
        
        setRecharges(json.data);
    }

    useEffect(() => { 
        callToReadAllRecharges();
    }, []);
    
    const onRecharge = async function(event) {
        if(!window.confirm(`Are you sure to recharge?`)){
            return;
        }
        const securityService = new SecurityService();
        const user = securityService.getUser();
        const axiosResponse = await playerAppService.doRecharge({
            amount: amount, 
            member_id:user.admin_id
        });
        const newUser = {...user,name:axiosResponse.data.name}
        securityService.setUser(newUser);
        alert('Recharge has been created successfully.');
        
        console.log(`Recharge has been done successfully`);

        callToReadAllRecharges();

    }
    const handleLogout = function(){
        navigate("/login");
    }

    return(
        <>  
        <PlayerLoggedInHeader  
            handleLogout={handleLogout} 
            username={username}/>

        <div className="container">
            <h3>Recharges List</h3>
                <div class="container">
                    <div class="input-group mb-3">
                        <div class="input-group-prepend">
                            <span class="input-group-text" id="amount-label">amount</span>
                        </div>
                        <input type="text" className="form-control" 
                        id="amount" 
                        aria-label="amount" aria-describedby="recharge-label"
                        value={amount} onChange={(event)=>{setAmount(event.target.value);}}/>
                        <button className="btn btn-primary" onClick={onRecharge}>Recharge</button>&nbsp;
                    </div>
                </div>                                                  
            <table class="table table-stripped table-dark">
                <thead>
                    <tr>
                    <th scope="col">#</th>
                    <th scope="col">member</th>
                    <th scope="col">date</th>
                    <th scope="col">amount</th>
                    <th></th>
                    </tr>
                </thead>
                <tbody>
                    { recharges.map((e,index) => 
                    {
                        return (
                            <>
                                <tr>
                                    <th scope="row">{index+1}</th>
                                    <td width="70%">{e.member.length > 0 && e.member[0].name}</td>
                                    <td width="70%">{e.date.substring(0,10)}</td>
                                    <td width="70%">{e.amount}</td>
                                </tr>
                            </>
                        );
                    } 
                    ) }    
                </tbody>
            </table>
        </div>
    </>
    );
}

export default Recharges;
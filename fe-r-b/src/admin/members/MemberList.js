
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminLoggedInHeader from "../header/AdminLoggedInHeader";
import SecurityService from "../../services/SecurityService";
import adminAppService from "../../services/AdminAppService";
function MemberList() { 
    const [members, setMembers] =  useState([]);
    const [username, setUsername] =  useState('');
    const navigate = useNavigate();

    const callToReadAllMembers =  async function(){
        const securityService = new SecurityService();        
        if(!securityService.isLoggedIn()){
            navigate("/admin/login");
            return;
        }
        
        setUsername(securityService.getUser().username)
        let axiosResponse; 
        
        try{
        axiosResponse = await adminAppService.readAllMembers()
        }
        catch(error)
        {
            alert('Login Expired');
            securityService.doLogout();
            navigate("/admin/login");
            return;
        } 
        const json =  axiosResponse.data; 
        
        if(!json.isLoggedIn) {
            alert('Login Expired');
            securityService.doLogout();
            navigate("/admin/login");
            return;
        }
        
        setMembers(json.data);
        
        
         
    }

    useEffect(() => { 
        callToReadAllMembers();
    }, []);

    const deleteByMember = async function(member){
        if(!window.confirm(`Are you sure to delete the members '${member.name}'?`)){
            return;
        }
        const axiosResponse = await adminAppService.deleteMember(member._id);
        const json = axiosResponse.data;
        alert(json.data.message);
        console.log(`${member.name} has been deleted successfully`);

        callToReadAllMembers();
    }
    const handleLogout = function(){
        navigate("/admin/login");
    }

    return(
        <>  
        <AdminLoggedInHeader  
            handleLogout={handleLogout} 
            username={username}/>

        <div className="container">
            <h3>Members List</h3>
            
            <table class="table table-stripped table-dark">
                <thead>
                    <tr>
                    <th scope="col">#</th>
                    <th scope="col">name</th>
                    <th scope="col">phone</th>
                    <th scope="col">wallet balance</th>
                    <th></th>
                    </tr>
                </thead>
                <tbody>
                    { members.map(member => 
                    {
                        return (
                            <>
                                <tr>
                                    <th scope="row">{member._id}</th>
                                    <td width="70%">{member.name}</td>
                                    <td width="70%">{member.phone_number}</td>
                                    <td width="70%">{member.wallet_balance}</td>
                                    <td>
                                        <a href={"/admin/members/view/" + member._id} className="btn btn-warning">View</a>&nbsp;&nbsp;
                                        <button className="btn btn-danger" onClick={ 
                                                    function(event) { 
                                                        deleteByMember(member); 
                                                    } 
                                                }>Delete</button>    
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row" colSpan={5}>
                                        min players: { member.min_players },
                                        max players: { member.max_players }
                                    </th>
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

export default MemberList;
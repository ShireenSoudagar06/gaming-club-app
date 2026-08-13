import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PlayerLogInHeader from "../header/PlayerLogInHeader";
import SecurityService from '../../services/SecurityService';
import authService from '../../services/AuthService';

function PlayerLogin() { 
    const initSignupData = 
    {
        name:"", 
        phone_number:"", 
        wallet_balance:0.0, 
        password:""
    };
    
    const [signupData, setSignupData] = useState(initSignupData);
    const navigate = useNavigate();
    
    const nocallToNothing = function() {
        const securityService = new SecurityService();        
        if(securityService.isLoggedIn()){
            navigate("/recharges");
            return;
        }
    }
    // eslint-disable-next-line
    useEffect(() => {nocallToNothing();}, []);
    const onTextChange = function(event) {
        const changedSignupData = {...signupData};
        changedSignupData[event.target.id] = event.target.value;
        setSignupData(changedSignupData);
    }

    const doSignup = async function(event) {
        const axiosResponse = await authService.player_signup({
            name:signupData.name, 
            phone_number:signupData.phone_number, 
            wallet_balance:signupData.wallet_balance, 
            password:signupData.password
        });
        console.log(axiosResponse)
        const json = axiosResponse.data;
        
        console.log(`${signupData.username} has been logged in successfully`);
        
        navigate("/login");
    }
    return(
        <>
            <PlayerLogInHeader/>
            
            <div>
                <h3>Signup</h3>
                <div class="container">
                <div className="form-group">
                        <label htmlFor="name">member name</label>
                        <input type="text" className="form-control"
                            id="name" aria-describedby="nameHelp" placeholder="Enter member name"
                            value={signupData.name} onChange={onTextChange} />
                        <small id="nameHelp" className="form-text text-muted">Please enter name.</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone_number">phone_number(username)</label>
                        <input type="text" className="form-control"
                            id="phone_number" aria-describedby="phone_numberHelp" placeholder="Enter phone_number"
                            value={signupData.phone_number} onChange={onTextChange} />
                        <small id="phone_numberHelp" className="form-text text-muted">Please enter phone_number.</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">password</label>
                        <input type="password" className="form-control"
                            id="password" aria-describedby="passwordHelp" placeholder="Enter password"
                            value={signupData.password} onChange={onTextChange} />
                        <small id="passwordHelp" className="form-text text-muted">Please enter password.</small>
                    </div>
                   
                    <button type="button" class="btn btn-success"
                     onClick={doSignup}>Login</button>
                </div>
            </div>
        </>
    );
}

export default PlayerLogin;
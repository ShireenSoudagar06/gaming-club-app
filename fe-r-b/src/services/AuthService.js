import { makeNotLoggedInApiCaller } from "./BaseService";


const apiCaller = makeNotLoggedInApiCaller();

class AuthService{
    login = (loginData) => {
        return apiCaller.post(`/login`, loginData);
    }
    
    player_login = (loginData) => {
        return apiCaller.post(`/player/login`, loginData);
    }

    player_signup = (signupData) => {
        return apiCaller.post(`/player/signup`, signupData);
    }
}

const authService = new AuthService();
export default authService;
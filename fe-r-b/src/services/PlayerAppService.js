import { makeNotLoggedInApiCaller,makeLoggedInApiCaller } from "./BaseService";
import SecurityService from "./SecurityService";

class PlayerAppService{
    doTransaction = (transactionData) => {
        const apiCaller = makeNotLoggedInApiCaller();
        return apiCaller.post(`/player/transactions`, transactionData);
    }
    
    doRecharge = (rechargeData) => {
        const securityService = new SecurityService();
        const user = securityService.getUser();
        const apiCaller = makeLoggedInApiCaller(user.token);
        return apiCaller.post(`/player/recharges`, rechargeData);
    }

    allRecharges = (member_id) => {
        const securityService = new SecurityService();
        const user = securityService.getUser();
        const apiCaller = makeLoggedInApiCaller(user.token);
        return apiCaller.get(`/player/recharges/${member_id}`);
    }
}

const playerAppService = new PlayerAppService();
export default playerAppService;
import { makeLoggedInApiCaller } from "./BaseService";
import SecurityService from "./SecurityService";


class AdminAppService{
    readAllMembers = () => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.get(`/admin/members`);
    }
    readOneMember = (id) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.get(`/admin/members/${id}`);
    } 
    deleteMember = (id) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.delete(`/admin/members/${id}`);
    }
    collectionsMonthly = (month) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.get(`/admin/collections/monthly/${month}`);
    }
    collectionsYearly = (year) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.get(`/admin/collections/yearly/${year}`);
    }
    transactions = (date) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.get(`/admin/transactions/date/${date}`);
    }
}

const adminAppService = new AdminAppService();
export default adminAppService;
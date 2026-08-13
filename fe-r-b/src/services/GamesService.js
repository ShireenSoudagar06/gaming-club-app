import { makeLoggedInApiCaller } from "./BaseService";
import SecurityService from "./SecurityService";


class GamesService{
    games_url = "/games";
    create = (newGame) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.post(`${this.games_url}`, newGame);
    }
    readAll = () => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.get(`${this.games_url}`);
    }
    readOne = (id) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.get(`${this.games_url}/${id}`);
    } 
    update = (id, changedGame) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.put(`${this.games_url}/${id}`, changedGame);
    }
    delete = (id) => {
        const securityService = new SecurityService();
        const apiCaller = makeLoggedInApiCaller(securityService.getUser().token);
        return apiCaller.delete(`${this.games_url}/${id}`);
    }       
}

const gamesService = new GamesService();
export default gamesService;
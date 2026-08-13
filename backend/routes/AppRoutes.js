class AppRoutes {   
    games = (gameController, adminController) => {
        app.post("/games", [adminController.tokenVerify], gameController.create);             
        app.get("/games", [adminController.tokenVerify], gameController.readAll);     
        app.get("/games/:id", [adminController.tokenVerify], gameController.readById);
        app.put("/games/:id", [adminController.tokenVerify], gameController.update);
        app.delete("/games/:id", [adminController.tokenVerify], gameController.remove);   
    }
    adminMembers = (memberController, adminController) => {        
        app.get("/admin/members", [adminController.tokenVerify], memberController.readAll);     
        app.get("/admin/members/:id", [adminController.tokenVerify], memberController.readById);
        app.delete("/admin/members/:id", [adminController.tokenVerify], memberController.remove);   
    }
    adminApp = (adminAppController, adminController) => {        
        app.get("/admin/collections/monthly/:month", [adminController.tokenVerify], adminAppController.collectionsMonthly);     
        app.get("/admin/collections/yearly/:year", [adminController.tokenVerify], adminAppController.collectionsYearly);
        app.get("/admin/transactions/date/:date", [adminController.tokenVerify], adminAppController.transactions);   
    }
    playerApp = (playerAppController, playerController) => {        
        app.post("/player/transactions", [playerController.tokenVerify], playerAppController.doTransaction);     
        app.post("/player/recharges", [playerController.tokenVerify], playerAppController.doRecharge);
        app.get("/player/recharges/:member_id", [playerController.tokenVerify], playerAppController.allRecharges);   
    }
    playerAuth = (playerController,memberController) => {
        app.post("/player/login", playerController.login);
        app.post("/player/signup", memberController.create);          
    }
    auth = (adminController) => {
        app.post("/login", adminController.login);          
    }
    root = (appController) => {
        app.get("/", appController.serverRootAction); 
    }
}

module.exports = AppRoutes;
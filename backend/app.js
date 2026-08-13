'use strict';
const { server_port, cors_origin,
    mongo_url, IS_DEBUG,
    jwtConfig
 } = require('./config'); 
global.server_port = server_port;
global.cors_origin = cors_origin;
global.mongo_url = mongo_url;
global.IS_DEBUG = IS_DEBUG;
global.jwtConfig = jwtConfig;

const express = require("express"); 
const cors = require("cors"); 
const mongoose = require("mongoose"); 

global.express = express;
global.cors = cors;
global.mongoose = mongoose;

const app = express(); 

global.app = app;

//...
const AppModel = require('./model/AppModel'); 
global.AppModel = AppModel;
//...
const AppController = require('./controller/AppController'); 
const AdminController = require('./controller/AdminController');
const GameController = require('./controller/GameController');
const MemberController = require('./controller/MemberController');
const AdminAppController = require('./controller/AdminAppController');
const PlayerController = require('./controller/PlayerController');
const PlayerAppController = require('./controller/PlayerAppController');


//...
global.appController = new AppController(); 
global.adminController = new AdminController();
global.gameController = new GameController();
global.memberController = new MemberController();
global.adminAppController = new AdminAppController();
global.playerController = new PlayerController();
global.playerAppController = new PlayerAppController();
//
const appModel = new AppModel(); 
global.appModel = appModel;
//
appController.connectToMongo();
const GameModel = appModel.GameModel(); 
const MemberModel = appModel.MemberModel();
const RechargeModel = appModel.RechargeModel(); 
const TransactionModel = appModel.TransactionModel();
const CollectionModel = appModel.CollectionModel(); 
const AdminModel = appModel.AdminModel();

global.GameModel = GameModel; 
global.MemberModel = MemberModel;
global.RechargeModel = RechargeModel;
global.TransactionModel = TransactionModel;
global.CollectionModel = CollectionModel; 
global.AdminModel = AdminModel;
//...
const AppRoutes = require('./routes/AppRoutes'); 
global.AppRoutes = AppRoutes;

// middlewares
    app.use(cors(cors_origin)); 
    app.use(express.json());                        
    app.use(express.urlencoded({extended: true}));  

// II - Routes for API end points
    const appRoutes = new AppRoutes();
    appRoutes.root(appController);
    //
    appRoutes.games(gameController, adminController);
    appRoutes.adminMembers(memberController, adminController);
    appRoutes.adminApp(adminAppController, adminController);
    appRoutes.playerApp(playerAppController, playerController);
    appRoutes.playerAuth(playerController,memberController);
    appRoutes.auth(adminController);

// III - runs the server
    app.listen(server_port, appController.serverInit);   
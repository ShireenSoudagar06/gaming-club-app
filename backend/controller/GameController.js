//GameModel
class GameController {
    create = async (request, response) => {
        const form = { ...request.body };
        
        let rbody = { };
        let rstatus = 200;

        try {
            const gameModel = new GameModel( 
                {
                _id : new mongoose.Types.ObjectId(),
                name: form.name, 
                price:form.price, 
                description: form.description, 
                min_players:form.min_players, 
                max_players:form.max_players
               } 
            );
            const gameModelRes = await gameModel.save();
            const gameModelDoc = await GameModel.findOne({_id: gameModel._id}).lean()
            
            rbody = {
                data : gameModelDoc,
                isError: false,
                isLoggedIn: true
            };

            if(IS_DEBUG) { console.log("create", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in creating game.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("create", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);
    }     
    
    readAll = async (request, response) => {
        let rbody = {};
        let rstatus = 200;

        try {
            const gameDocs = await GameModel.find().lean();

            rbody = {
                data : gameDocs,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { console.log("readAll", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading games.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("readAll", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);  
    }
    
    readById = async (request, response) => {
        const id = request.params.id;

        let rbody = {};
        let rstatus = 200;

        try {
            const gameDoc = await GameModel.findOne({ _id : id }).lean(); 
            if(!gameDoc) {
                rbody = {
                    data : {"message" : "Game is not found"},
                    isError: false,
                    isLoggedIn: true
                };
     
                
                if(IS_DEBUG) { console.log("readById", rbody); }

                rstatus = 404;
            }
            else {
                
                rbody = {
                    data : gameDoc,
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("readById", rbody); }
            }
        }
        catch( error ) {
            
            rbody = {
                data : {message : `Error in reading game.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("readById", rbody); }
            rstatus = 500;
        }

        response.status(rstatus).send(rbody);
    }

    update = async (request, response) => {
        //path variables
        const id = request.params.id;
        //form posted
        const form = { ...request.body };
        const game = { 
            name: form.name, 
            price:form.price, 
            description: form.description, 
            min_players:form.min_players, 
            max_players:form.max_players
        };  
        //
        let rbody = {};
        let rstatus = 200;

        try {
            const gameModelRes = await GameModel.findOneAndUpdate({ _id : id }, game, {new: true});
            const gameDoc = await GameModel.findOne({ _id : id }).lean()
            
            if(!gameDoc) {
                rbody = {
                    data : {"message" : "Game is not found"},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("update", rbody); }

                rstatus = 404;
            }
            else {
                rbody = {
                    data : gameDoc,
                    isError: false,
                    isLoggedIn: true
                };
                
                if(IS_DEBUG) { console.log("update", rbody); }
            }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in updating game.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
                
            if(IS_DEBUG) { console.log("update", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);        
    }
    
    remove = async (request, response) => {
        const id = request.params.id;
        
        let rbody = {};
        let rstatus = 200;

        try {
            const data = await GameModel.findOneAndDelete({ _id : id });

            if(!data) {
                rbody = {
                    data : {"message" : "Game is not found"},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("remove", rbody); }

                rstatus = 404;
            } 
            else { 
                rbody = {
                    data : {message: "Game is Deleted successfully."},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("remove", rbody); }
            }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in deleting game.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log(rbody); }


            rstatus = 500;
        }

        response.status(rstatus).send(rbody);
    }  
}

module.exports = GameController;
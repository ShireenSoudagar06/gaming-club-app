//SweetModel
class SweetController {
    create = async (request, response) => {
        const form = { ...request.body };
        
        let rbody = { };
        let rstatus = 200;

        try {
            const sweetModel = new SweetModel( 
                {
                _id : new mongoose.Types.ObjectId(),
                name: form.name, 
                selling_price: form.selling_price, 
                expiry_duration: form.expiry_duration, 
                description: form.description
                } 
            );
            const sweetModelRes = await sweetModel.save();
            const sweetModelDoc = await SweetModel.findOne({_id: sweetModel._id}).lean()
            
            rbody = {
                data : sweetModelDoc,
                isError: false,
                isLoggedIn: true
            };

            if(IS_DEBUG) { console.log("create", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in creating sweet.\n${error}`},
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
            const sweetDocs = await SweetModel.find().lean();

            rbody = {
                data : sweetDocs,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { console.log("readAll", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading sweets.\n${error}`},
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
            const sweetDoc = await SweetModel.findOne({ _id : id }).lean(); 
            if(!sweetDoc) {
                rbody = {
                    data : {"message" : "Sweet is not found"},
                    isError: false,
                    isLoggedIn: true
                };
     
                
                if(IS_DEBUG) { console.log("readById", rbody); }

                rstatus = 404;
            }
            else {
                
                rbody = {
                    data : sweetDoc,
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("readById", rbody); }
            }
        }
        catch( error ) {
            
            rbody = {
                data : {message : `Error in reading sweet.\n${error}`},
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
        const sweet = { name: form.name, 
            name: form.name, 
            selling_price: form.selling_price, 
            expiry_duration: form.expiry_duration, 
            description: form.description
        };  
        //
        let rbody = {};
        let rstatus = 200;

        try {
            const sweetModelRes = await SweetModel.findOneAndUpdate({ _id : id }, sweet, {new: true});
            const sweetDoc = await SweetModel.findOne({ _id : id }).lean()
            
            if(!sweetDoc) {
                rbody = {
                    data : {"message" : "Sweet is not found"},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("update", rbody); }

                rstatus = 404;
            }
            else {
                rbody = {
                    data : sweetDoc,
                    isError: false,
                    isLoggedIn: true
                };
                
                if(IS_DEBUG) { console.log("update", rbody); }
            }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in updating sweet.\n${error}`},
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
            const data = await SweetModel.findOneAndDelete({ _id : id });

            if(!data) {
                rbody = {
                    data : {"message" : "Sweet is not found"},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("remove", rbody); }

                rstatus = 404;
            } 
            else { 
                rbody = {
                    data : {message: "Sweet is Deleted successfully."},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("remove", rbody); }
            }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in deleting sweet.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log(rbody); }


            rstatus = 500;
        }

        response.status(rstatus).send(rbody);
    }  
}

module.exports = SweetController;
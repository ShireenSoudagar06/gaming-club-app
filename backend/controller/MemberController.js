//MemberModel
class MemberController {
    create = async (request, response) => {
        const form = { ...request.body };
        
        let rbody = { };
        let rstatus = 200;

        try {
            const memberModel = new MemberModel( 
                {
                _id : new mongoose.Types.ObjectId(),
                name:form.name, 
                phone_number:form.phone_number, 
                wallet_balance:form.wallet_balance, 
                password: form.password
               } 
            );
            const memberModelRes = await memberModel.save();
            const memberModelDoc = await MemberModel.findOne({_id: memberModel._id}).lean()
            
            rbody = {
                data : memberModelDoc,
                isError: false,
                isLoggedIn: true
            };

            if(IS_DEBUG) { console.log("create", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in creating member.\n${error}`},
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
            const memberDocs = await MemberModel.find().lean();

            rbody = {
                data : memberDocs,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { console.log("readAll", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading members.\n${error}`},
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
            const memberDoc = await MemberModel.findOne({ _id : id }).lean(); 
            if(!memberDoc) {
                rbody = {
                    data : {"message" : "Member is not found"},
                    isError: false,
                    isLoggedIn: true
                };
     
                
                if(IS_DEBUG) { console.log("readById", rbody); }

                rstatus = 404;
            }
            else {
                
                rbody = {
                    data : memberDoc,
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("readById", rbody); }
            }
        }
        catch( error ) {
            
            rbody = {
                data : {message : `Error in reading member.\n${error}`},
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
        const member = { 
            name:form.name, 
            phone_number:form.phone_number, 
            wallet_balance:form.wallet_balance, 
            password: form.password
        };  
        //
        let rbody = {};
        let rstatus = 200;

        try {
            const memberModelRes = await MemberModel.findOneAndUpdate({ _id : id }, member, {new: true});
            const memberDoc = await MemberModel.findOne({ _id : id }).lean()
            
            if(!memberDoc) {
                rbody = {
                    data : {"message" : "Member is not found"},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("update", rbody); }

                rstatus = 404;
            }
            else {
                rbody = {
                    data : memberDoc,
                    isError: false,
                    isLoggedIn: true
                };
                
                if(IS_DEBUG) { console.log("update", rbody); }
            }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in updating member.\n${error}`},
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
            const data = await MemberModel.findOneAndDelete({ _id : id });

            if(!data) {
                rbody = {
                    data : {"message" : "Member is not found"},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("remove", rbody); }

                rstatus = 404;
            } 
            else { 
                rbody = {
                    data : {message: "Member is Deleted successfully."},
                    isError: false,
                    isLoggedIn: true
                };
                if(IS_DEBUG) { console.log("remove", rbody); }
            }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in deleting member.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log(rbody); }


            rstatus = 500;
        }

        response.status(rstatus).send(rbody);
    }  
}

module.exports = MemberController;
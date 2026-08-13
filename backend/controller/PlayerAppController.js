class PlayerAppController {
    doTransaction = async (request, response) => {
        const form = { ...request.body };
        
        let rbody = { };
        let rstatus = 200;

        try {
            const transactionModel = new TransactionModel( 
                {
                    _id : new mongoose.Types.ObjectId(),
                    member_id: new mongoose.Types.ObjectId(form.member_id), 
                    date: new Date(), 
                    price: form.price, 
                    players_count: form.players_count, 
                    amount: form.amount
               } 
            );
            const transactionModelRes = await transactionModel.save();
            const transactionModelDoc = await TransactionModel.findOne({_id: transactionModel._id}).lean()
            //deduct the wallet = -form.amount
            // deduct wallet
            const memberCond = { _id : form.member_id }
            let memberModelDoc = await MemberModel.findOne(memberCond).lean() 
            const memberModelRes = await MemberModel.findOneAndUpdate(memberCond, 
                    {wallet_balance:parseFloat(memberModelDoc.wallet_balance) - parseFloat(form.amount)}, 
                    {new: true}
                );
            memberModelDoc = await MemberModel.findOne(memberCond).lean() 
            const oldPlayer = memberModelDoc;
            rbody = {
                data : transactionModelDoc,
                isError: false,
                isLoggedIn: true,
                name: `${oldPlayer.name}(${oldPlayer.phone_number}),wallet:Rs.${oldPlayer.wallet_balance}`
            };

            if(IS_DEBUG) { console.log("create", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in creating transaction.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("create", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);
    }     
    
    doRecharge = async (request, response) => {
        const form = { ...request.body };
        
        let rbody = { };
        let rstatus = 200;

        try {
            const rechargeModel = new RechargeModel( 
                {
                _id : new mongoose.Types.ObjectId(),
                member_id: new mongoose.Types.ObjectId(form.member_id), 
                date: new Date().toJSON().substring(0,10), 
                amount: form.amount
               } 
            );
            const rechargeModelRes = await rechargeModel.save();
            const rechargeModelDoc = await RechargeModel.findOne({_id: rechargeModel._id}).lean()
            // recharge to wallet
            const memberCond = { _id : form.member_id }
            let memberModelDoc = await MemberModel.findOne(memberCond).lean() 
            
            
            const memberModelRes = await MemberModel.findOneAndUpdate(memberCond, 
                    {wallet_balance:parseFloat(memberModelDoc.wallet_balance) + parseFloat(form.amount)}, 
                    {new: true}
                );
            memberModelDoc = await MemberModel.findOne(memberCond).lean() 
            const oldPlayer = memberModelDoc;
            // update collection 
            const collectionCond = { '$where': `this.date.toJSON().substring(0,10) == "${new Date().toJSON().substring(0,10)}"` }
            const collectionModelDoc = await CollectionModel.findOne(collectionCond).lean()
            console.log(100101,collectionModelDoc)
            if(collectionModelDoc) {
                const collectionModelRes = await CollectionModel.findOneAndUpdate(collectionCond, 
                    {amount: parseFloat(collectionModelDoc.amount) + parseFloat(form.amount)}, 
                    {new: true}
                );
            }else{
                const collectionModel = new CollectionModel( 
                    {
                        _id : new mongoose.Types.ObjectId(),
                        amount:parseFloat(form.amount), 
                        date:new Date().toJSON().substring(0,10)
                   } 
                );  
                const collectionModelRes = await collectionModel.save();
            }     
            rbody = {
                data : rechargeModelDoc,
                isError: false,
                isLoggedIn: true,
                name: `${oldPlayer.name}(${oldPlayer.phone_number}),wallet:Rs.${oldPlayer.wallet_balance}`
            };

            if(IS_DEBUG) { console.log("create", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in creating recharge.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("create", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);
    }     
    
    allRecharges = async (request, response) => {
        let member_id = request.params.member_id;
        let rbody = {};
        let rstatus = 200;
        console.log({member_id})
        try {
            const rechargeDocs = await RechargeModel.aggregate(
                [
                    {
                        $match: {
                            member_id: new mongoose.Types.ObjectId(member_id)
                        }
                    },
                    {
                        $lookup:
                        {
                            from: "members",
                            localField: "member_id",
                            foreignField: "_id",
                            as: "member"
                        }
                    }
                ]
            )
            rbody = {
                data : rechargeDocs,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { console.log("readAll", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading recharges.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("readAll", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);  
    }
}

module.exports = PlayerAppController;
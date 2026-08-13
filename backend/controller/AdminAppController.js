class AdminAppController {
    collectionsMonthly = async (request, response) => {
        //month filter and apply
        let filter_month = request.params.month;
        let rbody = {};
        let rstatus = 200;

        try {
            const  collectionDocs = await  CollectionModel.aggregate(
                [
                    {
                        $project: {
                            _id: 1,
                            date :{$substr:['$date',0,10]},
                            amount: 1,
                            month:{$substr:['$date',0,7]},
                            year:{$substr:['$date',0,4]}
                        }
                    },
                    {
                        $match: {
                            month: filter_month
                        }
                    },
                    { 
                        $group: {
                            _id: "$date",                
                            amount: { $sum: "$amount" },
                        }
                    },
                    {
                        $project: {
                            _id: 0,
                            date : "$_id",
                            amount: 1
                        }
                    }
                ]
            );

            rbody = {
                data :  collectionDocs,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { console.log("readAll", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading  collections.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("readAll", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);  
    }

    collectionsYearly= async (request, response) => {
        //year filter and apply
        let filter_year = request.params.year;
        let rbody = {};
        let rstatus = 200;

        try {
            const  collectionDocs = await  CollectionModel.aggregate(
                [
                    {
                        $project: {
                            _id: 1,
                            date :{$substr:['$date',0,10]},
                            amount: 1,
                            month:{$substr:['$date',0,7]},
                            year:{$substr:['$date',0,4]}
                        }
                    },
                    {
                        $match: {
                            year: filter_year
                        }
                    },
                    { 
                        $group: {
                            _id: "$month",                
                            amount: { $sum: "$amount" },
                        }
                    },
                    {
                        $project: {
                            _id: 0,
                            month : "$_id",
                            amount: 1
                        }
                    }
                ]
            );
            rbody = {
                data :  collectionDocs,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { console.log("readAll", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading  collections.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("readAll", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);  
    }

    transactions= async (request, response) => {
        //date filter and apply
        let filter_date = request.params.date;
        let rbody = {};
        let rstatus = 200;
        console.log({filter_date})
        try {
            const  transactionDocs = await  TransactionModel.aggregate(
                [
                    {
                        $project: {
                            _id: 1,
                            date :{$substr:['$date',0,10]},
                            month:{$substr:['$date',0,7]},
                            year:{$substr:['$date',0,4]},
                            amount: 1,
                            member_id: 1,
                            players_count: 1,
                            price: 1
                        }
                    },
                    {
                        $match: {
                            date: filter_date                        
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
                ])

            rbody = {
                data :  transactionDocs,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { console.log("readAll", rbody); }
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading  transactions.\n${error}`},
                isError: false,
                isLoggedIn: true
            };
            if(IS_DEBUG) { console.log("readAll", rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);  
    }
}


module.exports = AdminAppController;
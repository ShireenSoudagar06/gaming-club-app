//OrderBillModel, OrderItemModel
class SaleController {
    create = async (request, response) => {
        const form = { ...request.body };
        console.log({"debug_form":{...form}})
        let rbody = { };
        let rstatus = 200;

        try {
            let nextBillNumRecs = await OrderBillModel.find({})
                                          .sort({'bill_number_int':-1})
                                          .limit(1);
            let nextBillNum = 1;
            if(nextBillNumRecs.length > 0){
                nextBillNum = nextBillNumRecs[0].bill_number_int + 1;
            }                        
            let nextBillNumStr = `B${nextBillNum}`
            const orderBillModel = new OrderBillModel( {
                _id : new mongoose.Types.ObjectId(),
                date: new Date()/*form.date*/, 
                bill_number:nextBillNumStr, 
                bill_number_int: nextBillNum, 
                bill_amount: form.bill.bill_amount,
                outlet_id: form.bill.outlet_id
            } );
            
           
            let orderBillModelResult = await orderBillModel.save(); 
            //console.log('FIX01::',data);
        
            for(let item of form.items){
                const orderItemModel = new OrderItemModel({
                    _id             : new mongoose.Types.ObjectId(),
                    order_bill_id   : orderBillModel._id, 
                    item_id         : item.item_id, 
                    quantity        : item.quantity, 
                    price           : item.price
                });
                let orderItemModelResult = await orderItemModel.save(); 
            }
            let ord = await OrderBillModel.findOne({_id: orderBillModel._id}).lean();
            let ordItems = await OrderItemModel.find({order_bill_id: orderBillModel._id}).lean();
            ord['items'] = ordItems;
            //orderBillDoc['items'] = orderItems;
            //console.log('FIX002',data)
            rbody = ord;

            if(IS_DEBUG) { console.log("Created Sale.", rbody); }
        }
        catch( error ) {
            rbody = {message : `Error in creating sale.\n${error}`};           

            if(IS_DEBUG) { console.log(rbody); }

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);
    }     
    
    todaySales = async (request, response) => {
        let filter_date = request.params.date
        let outlet_id = request.params.outlet_id
        console.log({filter_date,outlet_id})
        let rbody = {};
        let rstatus = 200;

        try {
            const reportRes = await OrderBillModel.aggregate(
                [
                    {
                        $project: {
                            _id: 1,
                            date: {$substr:['$date',0,10]},
                            bill_number: 1,
                            bill_amount: "$bill_amount",
                            outlet_id:1
                        }
                    },
                    {
                        $match: {
                            date: filter_date,
                            outlet_id: new mongoose.Types.ObjectId(outlet_id)
                        }
                    }
                ]
            )
            

            rbody = {
                data : reportRes,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { 'todaySales', console.log(rbody); } 
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading all sales.\n${error}`},
                isError: true,
                isLoggedIn: true
            };

            if(IS_DEBUG) { 'todaySales', console.log(rbody); } 

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);  
    }

    monthlySales = async (request, response) => {
        let filter_month = request.params.month;
        console.log({filter_month})
        let rbody = {};
        let rstatus = 200;

        try {
            const reportRes = await OrderBillModel.aggregate(
                [
                    {
                        $project: {
                            _id: 1,
                            date :{$substr:['$date',0,10]},
                            bill_number: 1,
                            bill_amount: 1,
                            outlet_id:1,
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
                            _id: {date:"$date",outlet_id:"$outlet_id"},                
                            total_amount: { $sum: "$bill_amount" },
                        }
                    },
                    {
                        $project: {
                            _id: 0,
                            date : "$_id.date",
                            outlet_id : "$_id.outlet_id",
                            total_amount: 1
                        }
                    }
                ]
            );

            rbody = {
                data : reportRes,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { 'monthlySales', console.log(rbody); } 
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading all sales.\n${error}`},
                isError: true,
                isLoggedIn: true
            };

            if(IS_DEBUG) { 'monthlySales', console.log(rbody); } 

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);  
    }

    yearlySales = async (request, response) => {
        let filter_year = request.params.year;
        console.log({filter_year})
        let rbody = {};
        let rstatus = 200;

        try {
            const reportRes = await OrderBillModel.aggregate(
                [
                    {
                        $project: {
                            _id: 1,
                            date: 1,
                            bill_number: 1,
                            bill_amount: 1,
                            outlet_id:1,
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
                            _id: {month: "$month", outlet_id: "$outlet_id"},                
                            total_amount: { $sum: "$bill_amount" },
                        }
                    },
                    {
                        $project: {
                            _id: 0,
                            month : "$_id.month",
                            outlet_id : "$_id.outlet_id",
                            total_amount: 1
                        }
                    }
                ]
            );

            rbody = {
                data : reportRes,
                isError: false,
                isLoggedIn: true
            };
            
            if(IS_DEBUG) { 'yearlySales', console.log(rbody); } 
        }
        catch( error ) {
            rbody = {
                data : {message : `Error in reading all sales.\n${error}`},
                isError: true,
                isLoggedIn: true
            };

            if(IS_DEBUG) { 'yearlySales', console.log(rbody); } 

            rstatus = 500;
        }

        response.status(rstatus).send(rbody);  
    }

}

module.exports = SaleController;
class AppModel {
    GameModel = () => {
        const collection_name = 'game';
        const collection_fields = {
            name: String, 
            price:Number, 
            description: String, 
            min_players:Number, 
            max_players:Number
        };
        const collection_config = {
            timestamps: false
        };
        
        const schema = mongoose.Schema(collection_fields, collection_config);
        const Model = mongoose.model(collection_name, schema);
    
        return Model;
    }
    MemberModel = () => {
        const collection_name = 'member';
        const collection_fields = {
            name:String, 
            phone_number:String, 
            wallet_balance:Number, 
            password: String 
        };
        const collection_config = {
            timestamps: false
        };
        
        const schema = mongoose.Schema(collection_fields, collection_config);
        const Model = mongoose.model(collection_name, schema);
    
        return Model;
    }
    RechargeModel = () => {
        const collection_name = 'recharge';
        const collection_fields = {
            member_id:{ type: mongoose.Schema.Types.ObjectId, ref: 'member' }, 
            date:Date, 
            amount:Number
        };
        const collection_config = {
            timestamps: false
        };
        
        const schema = mongoose.Schema(collection_fields, collection_config);
        const Model = mongoose.model(collection_name, schema);
    
        return Model;
    }
    TransactionModel = () => {
        const collection_name = 'transaction';
        const collection_fields = {
            member_id:{ type: mongoose.Schema.Types.ObjectId, ref: 'member' }, 
            date:Date, 
            price:Number, 
            players_count:Number, 
            amount:Number
        };
        const collection_config = {
            timestamps: false
        };
        
        const schema = mongoose.Schema(collection_fields, collection_config);
        const Model = mongoose.model(collection_name, schema);
    
        return Model;
    }
    CollectionModel = () => {
        const collection_name = 'collection';
        const collection_fields = {
            amount:Number, 
            date:Date
        };
        const collection_config = {
            timestamps: false
        };
        
        const schema = mongoose.Schema(collection_fields, collection_config);
        const Model = mongoose.model(collection_name, schema);
    
        return Model;
    }
    AdminModel = () => {
        const collection_name = 'admin';
        const collection_fields = {
            name:String, password:String
        };
        const collection_config = {
            timestamps: false
        };
        
        const schema = mongoose.Schema(collection_fields, collection_config);    
        const Model = mongoose.model(collection_name, schema);
    
        return Model;
    }
}

module.exports = AppModel;
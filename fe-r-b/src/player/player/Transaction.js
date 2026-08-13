
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PlayerLoggedInHeader from "../header/PlayerLoggedInHeader";
import SecurityService from "../../services/SecurityService";
import gamesService from "../../services/GamesService";
import playerAppService from "../../services/PlayerAppService";
function Transaction() { 
    const [games, setGames] =  useState([]);
    const [players, setPlayers] =  useState([1]);
    const [username, setUsername] =  useState('');
    const [transaction, setTransaction] = useState({
        'game' : {_id:'',name:'',description:'',price:0.0,min_players:1,max_players:1},
        players_count:1,
        amount:0.0
    });
    const navigate = useNavigate();

    const callToReadAllGames =  async function(){
        const securityService = new SecurityService();        
        if(!securityService.isLoggedIn()){
            navigate("/login");
            return;
        }
        
        setUsername(securityService.getUser().name)
        let axiosResponse; 
        
        try{
        axiosResponse = await gamesService.readAll()
        }
        catch(error)
        {
            alert('Login Expired');
            securityService.doLogout();
            navigate("/login");
            return;
        } 
        const json =  axiosResponse.data; 
        
        if(!json.isLoggedIn) {
            alert('Login Expired');
            securityService.doLogout();
            navigate("/login");
            return;
        }
        
        setGames(json.data);
    }

    useEffect(() => { 
        callToReadAllGames();
    }, []);

    const selectGame = async function(game){
        setTransaction({...transaction,game:game,
                players_count:game.min_players,amount:game.price*game.min_players    })
        let playerCounts = []
        for(let I = game.min_players; I <= game.max_players; I++){
            playerCounts.push(I)
        }
        setPlayers(playerCounts)
    }
    const onItemChange = function(event){
        const  changedTransaction = {
            ...transaction,
            players_count: parseInt(event.target.value),
            amount: parseInt(event.target.value) * transaction.game.price
        };
        
        setTransaction(changedTransaction);
    }
    const handleLogout = function(){
        navigate("/login");
    }
    const doPlay = async function(event){
        if(!window.confirm(`Are you sure to play the game '${transaction.game.name}'?`)){
            return;
        }
        const securityService = new SecurityService(); 
        const user = securityService.getUser();

        let bal = parseFloat(user.name.substr(user.name.indexOf('Rs.')+3))

        if(bal < transaction.amount) {
            alert(`Your wallet balance (Rs.${bal}) is not enough to play the game.\nRecharge and play.`);
            return;
        }

        const axiosResponse = await playerAppService.doTransaction({
            member_id: user.admin_id, 
            price:transaction.game.price, 
            players_count: transaction.players_count, 
            amount:transaction.amount
        });
        const newUser = {...user,name:axiosResponse.data.name}
        securityService.setUser(newUser);

        alert(`You do play ${transaction.game.name}. All the best.`);
        navigate("/recharges")
        console.log(`You do play ${transaction.game.name}. All the best.`);
    }
    
    return(
        <>  
        <PlayerLoggedInHeader  
            handleLogout={handleLogout} 
            username={username}/>

        <div className="container">
            <h3>Games List</h3>
            { /* JSON.stringify(transaction) */}
            
            <table class="table table-stripped table-dark">
                <thead>
                    <tr>
                    <th scope="col">#</th>
                    <th scope="col">name</th>
                    <th scope="col">price</th>
                    <th scope="col">description</th>
                    <th></th>
                    </tr>
                </thead>
                <tbody>
                    { games.map(game => 
                    {
                        return (
                            <>
                                <tr className={game._id === transaction.game._id && "success"}> 
                                    <th scope="row">{game._id}</th>
                                    <td width="70%">{game.name}</td>
                                    <td width="70%">{game.price}</td>
                                    <td width="70%">{game.description}</td>
                                    <td>
                                         <button className="btn btn-danger" onClick={ 
                                                    function(event) { 
                                                        selectGame(game); 
                                                    } 
                                                }>Select</button>    
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row" colSpan={5}>
                                        min players: { game.min_players },
                                        max players: { game.max_players }
                                    </th>
                                </tr>
                            </>
                        );
                    } 
                    ) }    
                </tbody>
            </table>
            <div class="container">
                    <div className="form-group">
                        <label htmlFor="name">Players#</label>
                        <select className="form-control" 
                            id="players_count" 
                            value={transaction.players_count} onChange={onItemChange}>
                            {players.map(
                                    (player_count) => 
                                    <option value={player_count}>{player_count}</option>
                                )}   
                        </select> 
                    </div>
                    <div className="form-group">
                        <label>Price:{transaction.game.price}</label>
                    </div>
                    <div className="form-group">
                        <label>Amount:{transaction.amount}</label>
                    </div>
                    <button className="btn btn-warning" 
                        onClick={doPlay}>Start Play</button>
            </div>
            
        </div>
    </>
    );
}

export default Transaction;
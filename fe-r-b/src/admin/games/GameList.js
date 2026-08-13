
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminLoggedInHeader from "../header/AdminLoggedInHeader";
import SecurityService from "../../services/SecurityService";
import gamesService from "../../services/GamesService";
function GameList() { 
    const [games, setGames] =  useState([]);
    const [username, setUsername] =  useState('');
    const navigate = useNavigate();

    const callToReadAllGames =  async function(){
        const securityService = new SecurityService();        
        if(!securityService.isLoggedIn()){
            navigate("/admin/login");
            return;
        }
        
        setUsername(securityService.getUser().username)
        let axiosResponse; 
        
        try{
        axiosResponse = await gamesService.readAll()
        }
        catch(error)
        {
            alert('Login Expired');
            securityService.doLogout();
            navigate("/admin/login");
            return;
        } 
        const json =  axiosResponse.data; 
        
        if(!json.isLoggedIn) {
            alert('Login Expired');
            securityService.doLogout();
            navigate("/admin/login");
            return;
        }
        
        setGames(json.data);
        
        
         
    }

    useEffect(() => { 
        callToReadAllGames();
    }, []);

    const deleteByGame = async function(game){
        if(!window.confirm(`Are you sure to delete the games '${game.name}'?`)){
            return;
        }
        const axiosResponse = await gamesService.delete(game._id);
        const json = axiosResponse.data;
        alert(json.data.message);
        console.log(`${game.name} has been deleted successfully`);

        callToReadAllGames();
    }
    const handleLogout = function(){
        navigate("/admin/login");
    }

    return(
        <>  
        <AdminLoggedInHeader  
            handleLogout={handleLogout} 
            username={username}/>

        <div className="container">
            <h3>Games List</h3>
            <a href="/admin/games/add" className="btn btn-success">Add Games</a>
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
                                <tr>
                                    <th scope="row">{game._id}</th>
                                    <td width="70%">{game.name}</td>
                                    <td width="70%">{game.price}</td>
                                    <td width="70%">{game.description}</td>
                                    <td>
                                        <a href={"/admin/games/edit/" + game._id} className="btn btn-warning">Edit</a>&nbsp;&nbsp;
                                        <button className="btn btn-danger" onClick={ 
                                                    function(event) { 
                                                        deleteByGame(game); 
                                                    } 
                                                }>Delete</button>    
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
        </div>
    </>
    );
}

export default GameList;
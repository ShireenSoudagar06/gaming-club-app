import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

import AdminLoggedInHeader from "../header/AdminLoggedInHeader";
import gamesService from '../../services/GamesService';

function GameEdit() {
    const initGame = {
        name: "",
        price: 0.0,
        description: "",
        min_players: 1,
        max_players: 1
    };
    const [game, setGame] = useState(initGame);
    const params = useParams();
    const navigate = useNavigate();

    const callToReadGameById = async function () {
        const axiosResponse = await gamesService.readOne(params.id);
        const json = axiosResponse.data;

        setGame(json.data);
    }

    useEffect(() => {
        callToReadGameById();
    }, []);

    const onTextChange = function (event) {
        const changedGame = { ...game };
        changedGame[event.target.id] = event.target.value;
        if(event.target.id === 'min_players'){
            changedGame['max_players'] = event.target.value;
        }
        setGame(changedGame);
    }

    const doUpdateGame = async function (event) {
        if (!window.confirm(`Are you sure to update the game '${game.name}'?`)) {
            return;
        }
        const axiosResponse = await gamesService.update(params.id, {
            name: game.name,
            price: game.price,
            description: game.description,
            min_players: game.min_players,
            max_players: game.max_players
        });

        alert('Games is updated successfully.');
        navigate("/admin/games/list")
        console.log(`${game.name} has been updated successfully`);
    }


    return (
        <>  <AdminLoggedInHeader />
            <div>
                <a href="/games/list" className="btn btn-light">&lt;&lt;Go Back</a>
                <h3>Edit Games</h3>

                <div class="container">
                    <div className="form-group">
                        <label htmlFor="name">game name</label>
                        <input type="text" className="form-control"
                            id="name" aria-describedby="nameHelp" placeholder="Enter game name"
                            value={game.name} onChange={onTextChange} />
                        <small id="nameHelp" className="form-text text-muted">Please enter name.</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="price">price</label>
                        <input type="text" className="form-control"
                            id="price" aria-describedby="priceHelp" placeholder="Enter price"
                            value={game.price} onChange={onTextChange} />
                        <small id="priceHelp" className="form-text text-muted">Please enter price.</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">description</label>
                        <textarea className="form-control"
                            id="description" aria-describedby="descriptionHelp" placeholder="Enter description"
                            value={game.description} onChange={onTextChange}>
                        </textarea>
                        <small id="descriptionHelp" className="form-text text-muted">Please enter description.</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="min_players">min players</label>
                        <input type="number" min="1" max="11" className="form-control"
                            id="min_players" aria-describedby="min_playersHelp" placeholder="Enter min players"
                            value={game.min_players} onChange={onTextChange} />
                        <small id="min_playersHelp" className="form-text text-muted">Please enter min players.</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="max_players">max players</label>
                        <input type="number" min={game.min_players} max="11" className="form-control"
                            id="max_players" aria-describedby="max_playersHelp" placeholder="Enter max players"
                            value={game.max_players} onChange={onTextChange} />
                        <small id="max_playersHelp" className="form-text text-muted">Please enter max players.</small>
                    </div>


                    <button type="button" class="btn btn-warning"
                        onClick={doUpdateGame}>Update Game</button>
                </div>
            </div>
        </>
    );
}

export default GameEdit;
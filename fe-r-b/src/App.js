import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AdminLogin from "./admin/login/AdminLogin";

import GameList from "./admin/games/GameList";
import GameAdd from "./admin/games/GameAdd";
import GameEdit from "./admin/games/GameEdit";

import MemberList from "./admin/members/MemberList";
import MemberEdit from "./admin/members/MemberEdit";

import PlayerLogin from "./player/login/PlayerLogin";
import PlayerSignup from "./player/login/PlayerSignup";
import Recharges from "./player/player/Recharges";
import Transaction from "./player/player/Transaction";

import TransactionDaily from "./admin/transactions/TransactionDaily";
import CollectionMonthly from "./admin/collections/CollectionMonthly";
import CollectionYearly from "./admin/collections/CollectionYearly";

function App() {
  return (
    <div className="">      
        <BrowserRouter>            
        <Routes>  
            <Route path="/admin" element={<AdminLogin/>} />
            <Route path="/admin/login" element={<AdminLogin/>} />

            <Route path="/admin/games/list" element={<GameList/>} />
            <Route path="/admin/games/add" element={<GameAdd/>} />
            <Route path="/admin/games/edit/:id" element={<GameEdit/>} />

            <Route path="/admin/members/list" element={<MemberList/>} />
            <Route path="/admin/members/view/:id" element={<MemberEdit/>} />
            <Route path="/admin/transactions" element={<TransactionDaily/>} />
            <Route path="/admin/collections/monthly" element={<CollectionMonthly/>} />
            <Route path="/admin/collections/yearly" element={<CollectionYearly/>} />

            <Route path="/" element={<PlayerLogin/>} />
            <Route path="/login" element={<PlayerLogin/>} />
            <Route path="/signup" element={<PlayerSignup/>} />
            <Route path="/recharges" element={<Recharges/>} />
            <Route path="/play" element={<Transaction/>} />
        </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserRegister from "../modules/user/UserRegister";
import UserLogin from "../modules/user/UserLogin";
import FoodPartnerRegister from "../modules/food-partner/FoodPartnerRegister";
import FoodPartnerLogin from "../modules/food-partner/FoodPartnerLogin";
import Home from "../modules/general/Home";
import Search from "../modules/general/Search";
import Reels from "../modules/general/Reels";
import CreateFood from "../modules/food-partner/CreateFood";
import Profile from "../modules/food-partner/Profile";



const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/reels" element={<Reels />} />
                <Route path="/user/register" element={<UserRegister />} />
                <Route path="/user/login" element={<UserLogin />} />
                <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
                <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
                <Route path="/create-food" element={<CreateFood />} />
                <Route path="/food-partner/:id" element={<Profile />} />
            </Routes>
        </Router>
    )
}


export default AppRoutes;
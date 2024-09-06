import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import HomePage from './pages/Home';
import TradePage from './pages/Trade';
import MarketPage from './pages/Market';
import LoadingPage from './pages/Loading';

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/trade" element={<PrivateRoute>
                <TradePage />
            </PrivateRoute>} />
            <Route path="/market" element={<PrivateRoute>
                <MarketPage />
            </PrivateRoute>} />
            <Route path='/loading' element={<LoadingPage />} />
        </Routes>
    );
}

export default AppRoutes;
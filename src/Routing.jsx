import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import Header from './components/Header';
import Sectwo from './components/Sectwo';

const Routing = () => {
     const url = window.location.href.split("/");
console.log(url);
    return (
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/' element={<Header />} />
        <Route path='*' element={<ErrorPage />} />
    </Routes>
    </BrowserRouter>

    );
}
 
export default Routing;
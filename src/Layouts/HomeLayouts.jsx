import React from 'react';
import Navbar from '../Components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const HomeLayouts = () => {
    return (
        <div className='flex flex-col min-h-screen max-w-7xl mx-auto py-4'>
            <Navbar/>
            <main className="flex-grow">
                <Outlet/>
            </main>
            <Footer/>
        </div>
    );
};

export default HomeLayouts;
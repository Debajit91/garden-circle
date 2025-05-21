import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar/Navbar';

const AuthLayout = () => {
    return (
        <div className='flex flex-col min-h-screen max-w-7xl mx-auto py-4'>
           <header>
            <Navbar/>
           </header>
            <main className='flex-grow max-w-7xl mx-auto py-4'>
                <Outlet/>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    );
};

export default AuthLayout;
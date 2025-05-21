import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

const AuthLayout = () => {
    return (
        <div className='min-h-screen'>
           <header className='max-w-7xl mx-auto'>
            <Navbar/>
           </header>
            <main className='max-w-7xl mx-auto py-4'>
                <Outlet/>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    );
};

export default AuthLayout;
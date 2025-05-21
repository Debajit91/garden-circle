import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa6';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="rounded-xl bg-gradient-to-r from-green-200 via-green-600 to-green-900 text-white border-t border-green-800 px-4 py-8 mt-12">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        
        {/* Branding */}
        <div className='py-6 text-center sm:text-left md:text-center'>
          <img className="w-[200px] inline-block" src="/Logo.png" alt="logo" />
        </div>

        {/* Quick Links */}
        <div className='text-center'>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/terms" className="hover:underline">Terms & Conditions</Link></li>
            <li><Link to="/privacy" className="hover:underline">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className='flex flex-col items-center'>
          <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-500">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-500">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-500">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-white mt-6">&copy; {new Date().getFullYear()} GardenCircle. All rights reserved.</p>
    </footer>
    );
};

export default Footer;
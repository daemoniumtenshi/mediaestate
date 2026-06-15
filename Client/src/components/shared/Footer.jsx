import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return ( 
        <footer className="bg-green-700 px-4 md:px-16 lg:px-28 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h2 className="text-lg font-bold mb-4">
                    About Us
                    </h2>
                    <p className="text-gray-300">
                        We are a team dedicated to providing a centralized platform that facilitates easy acquisition of our premium real estate.
                    </p>
                </div>
                <div>
                    <h2 className="text-lg font-bold mb-4">
                    Quick Links    
                    </h2>
                    <ul>
                        <li><a href="#" className="hover:underline text-gray-300">Home</a></li>
                        <li><a href="" className="hover:underline text-gray-300">Services</a></li>
                        <li><a href="" className="hover:underline text-gray-300">Contact</a></li>
                        <li><a href="" className="hover:underline text-gray-300">About</a></li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-lg font-bold mb-4">
                    Follow Us
                    </h2>
                    <ul className="flex space-x-4">
                        <li> <FaFacebook className="text-blue-500"/><a href="" className="hover:underline text-gray-300">Facebook</a></li>
                        <li> <FaTwitter className="text-sky-500"/><a href="" className="hover:underline text-gray-300">Twitter</a></li>
                        <li> <FaInstagram className="text-orange-500"/><a href="" className="hover:underline text-gray-300">Instagram</a></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-grey-600 pt-6 text-gray-300 text-center mt-6">
                <p>© 2026 MEDIAESTATE. All Rights Reserved.</p>
            </div>
        </footer>
    )
}

export default Footer
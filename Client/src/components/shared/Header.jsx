import React from 'react';
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom'

const Header = () => {
    const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false)
    return (
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-green-500/20 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-14" sm:h-16 md:h-20>
                    <div className="flex items-center space-x-1 group cursor-pointer" >
                        <div>
                          <img
                          src="/logo-croppednb.png"
                          alt="MediaEstate"
                          className="w-6 h-6 sm:w-8 sm:h-8"
                          />
                        </div>
                          <span className="text-lg sm:text-xl md:text-2xl font-medium font-sans">
                            <span className="text-white">Media</span>
                            <span className="text-green-950">Estate</span>
                          </span>
                    </div>

                    {/* Nav Links */}
                    <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                        <a href="#features" className="text-white hover:text-green-950 text-sm lg:text-base">
                          Features
                        </a>
                        <a href="#pricing" className="text-white hover:text-green-950 text-sm lg:text-base">
                          Pricing
                        </a>
                        <a href="#testimonials" className="text-white hover:text-green-950 text-sm lg:text-base">
                          Testimonials
                        </a>
                    </div>
                    
                    <button 
                     className="md:hidden p-2 text-white hover:text-green-950"
                     onClick={() => setMobileMenuIsOpen((prev) => !prev)}
                     >
                      {mobileMenuIsOpen ? (<X className="w-5 h-5 sm:w-6 sm:h-6"/>) : (
                       <Menu className="w-5 h-5 sm:w-6 sm:h-6"/>
                      )}
                    </button>

                   
                </div>
            </div>

            {mobileMenuIsOpen && (
                <div className="md:hidden bg-green-600 backdrop-blur-lg border-t border-green-400 animate-in slide-in-from-top duration-300">
                    <div className ="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
                        <a href="#features"
                        onClick ={() => setMobileMenuIsOpen(false)} 
                        className=" block text-white hover:text-green-950 text-sm lg:text-base">
                          Features
                        </a>
                        <a href="#pricing"
                        onClick ={() => setMobileMenuIsOpen(false)} 
                        className="block text-white hover:text-green-950 text-sm lg:text-base">
                          Pricing
                        </a>
                        <a href="#testimonials"
                        onClick ={() => setMobileMenuIsOpen(false)} 
                        className="block text-white hover:text-green-950 text-sm lg:text-base">
                          Testimonials
                        </a>
                    </div>
                </div>
            )}    
        </nav>
    )
}

export default Header
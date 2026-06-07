import React from 'react';
import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

const Hero = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0})

    useEffect(() => {
        function handleMouseMove(e) {
           setMousePosition({x: e.clientX, y: e.clientY})
        }

        window.addEventListener("mousemove", handleMouseMove)

        return () => window.removeEventListener("mousemove", handleMouseMove); 
    }, [])
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden ">
            <div className="absolute inset-0 opacity-30" style={{
                background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 255,0, 1.0), transparent 40%)`
            }} />

            <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-green-400 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-green-300 rounded-full blur-3xl animate-pulse delay-1000"/>

            <div className="max-w-7xl mx-auto text-center relative w-full">
                <div className="max-w-7xl mx-auto flex-col lg:grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center relative">
                    <div>
                    <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-green-800 border border-green-900/20 rounded-full mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700">
                       <Sparkles className="w-4 h-4 text-green-200"/>
                       <span className="text-xs sm:text-sm text-green-200">Introducing The Media Estate Platform</span>
                    </div>

                    
                    <h1 className="text-center lg:text-left text-5xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700 delay-700 leading-tight">
                       <span className="bg-gradient-to-r from-white via-green-200 to-green-400 bg-clip-text text-transparent block mb-1 sm:mb-2">Fair Prices</span>
                       <span className="bg-gradient-to-r from-green-200 via-green-600 to-green-800 bg-clip-text text-transparent block mb-1 sm:mb-2">Premium Locations</span>
                       <span className="bg-gradient-to-r from-white via-green-200 to-green-400 bg-clip-text text-transparent block mb-1 sm:mb-2">With Media Estate</span>
                    </h1>

                    <p className="text-center text-md sm:text-base lg:text-lg text-green-900 max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8 animate-in slide-in-from-bottom duration-700 delay-200 leading-relaxed lg:text-left" >
                    We make land ownership simple, secure, and rewarding. We offer carefully verified plots in strategic locations with clear documentation, transparent pricing, and professional guidance throughout the purchase process. Whether you're buying to build your dream home, start a business, or invest for the future, we are committed to helping you acquire valuable property with confidence and peace of mind.
                    </p>

                    <div className=" flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-12 animate-in slide-in-from-bottom duration-700 delay-300">
                      <button className=" hover:text-green-900 group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-b from-green-400 to-green-800 rounded-lg font-semibold text-sm sm:text-base transition-all dutration-300 hover:scale-102 flex items-center justify-center space-x-2">
                          <span className="font-sans">View Plots</span>
                      </button>
                    </div>
                </div>


                
               

                <div className="relative order-2 w-full">
                    <img
                    src="/plotsample.jpg"
                    alt="plot"
                    className="relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-l lg:h-105"  
                    />
                </div>    

                </div>
            </div>

        
        </section>
    )
}

export default Hero
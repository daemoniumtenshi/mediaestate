import React from 'react'
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import image1 from '../assets/sample1.jpg';
import image2 from '../assets/sample2.jpg';
import image3 from '../assets/sample3.jpg';
import { Dessert } from 'lucide-react';
import { Star } from 'lucide-react';
import { Check } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Home = () => {
    const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0})
    
        useEffect(() => {
            function handleMouseMove(e) {
               setMousePosition({x: e.clientX, y: e.clientY})
            }
    
            window.addEventListener("mousemove", handleMouseMove)
    
            return () => window.removeEventListener("mousemove", handleMouseMove); 
        }, [])

    const features = [
       {
        title: "Plethora Of Plots To Choose From",
        description:"Browse a wide selection of plots in prime locations, suited to different investment needs. Find the perfect land for your next project with ease.",
        image: image1,
        imagePosition: "left",
       },
       {
        title: "Exclusivity At The Cost Of An Admin Fee",
        description:"Any plot of your choice can be reserved for a 14-day period to be sold only to you after the payment of an administration fee.",
        image: image2,
        imagePosition: "right",
       },
       {
        title: "Pay At Once Or Through Installments",
        description:"You can choose to either pay the price of the plot(s) in a single payment or through multiple installments within the exclusivity period your admin fee provides.",
        image: image3,
        imagePosition: "left",
       },
    ];
    
    const plans = [
    {
        name: "Admin Fee",
        price: "10,000 Naira",
        description: "Allocates a plot to be purchased by you exclusively",
        features: [
            "Single admin fee is applicable to only one plot",
            "i.e. admin fee for two plots will cost 20,000 Naira and so on ",
            "Admin fees provide grace period for installment fees"
        ],
        mostPopular: false,
    },
    {
        name: "Plot(s) price",
        price: "3.8 million Naira Per Plot",
        description: "Ownership of plot is assigned to you upon completion",
        features: [
            "Assigns ownership",
            "Documents provided upon completion",
        ],
        mostPopular: false,
    },
    {
        name: "Installments for Plots(s)",
        price: "Less than or equal to plot(s) price",
        description: "pay for plot(s) gradually within grace period provided by admin fee",
        features: [
            "Pay what you can",
            "Admin fee allows you 14 days to complete installments",
            "Admin fee can be repaid to extend grace period"
        ],
        mostPopular: true,
    },
    ];

    return (
        <div >

          <div className ="Header">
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
                                   <Link to="/auth" className="text-white hover:text-green-950 text-sm lg:text-base">
                                     Login
                                   </Link>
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
                                   <Link to="/auth"
                                   onClick ={() => setMobileMenuIsOpen(false)} 
                                   className="block text-white hover:text-green-950 text-sm lg:text-base">
                                     Login
                                   </Link>
                               </div>
                           </div>
                       )}    
                   </nav>
          </div>

          <div className="Hero">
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
          </div>

          <div className="Features">
             <section id="features" className="py=16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 sm:mb-16 lg:mb-20">
                    <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 mt-5">
                        <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Have A Look!</span>
                        <br />
                        <span className="bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">What We Offer</span>
                    </h2>
                </div>

                <div className="space-y-16 sm:space-y-20 lg:space-y-32">
                    {features.map((feature, key) => (
                        <div key={key} className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 ${feature.imagePosition === "right" ? "lg:flex-row-reverse" : ""}`}>
                          <div className="flex-1 w-full">  
                           <div className="relative group">  
                            <div className=" rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-sm">
                                <div >
                                  <img src={feature.image} className="bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-l lg:h-75 lg:w-125" />
                                </div>
                            </div>
                           </div>
                          </div>

                         <div className="flex-1 w-full">
                            <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                                <h3 className="text-4xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">{feature.title}</h3>
                                <p className="text-green-900 text-base text-xl sm:text-lg leading-relaxed">{feature.description}</p>
                            </div>
                         </div>   
                        </div>
                    ))}
                </div>
             </div>
           </section>
          </div>

          <div className="Pricing">
             <section id="pricing" className="py=16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
                         <div className="max-w-7xl mx-auto">
                             <div className="text-center mb-12 sm:mb-16 lg:mb-20">
                                 <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 mt-5">
                                     <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Simple, Transparent</span>
                                     <br />
                                     <span className="bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">Pricing Plans</span>
                                 </h2>
                                 <p className="text-green-900 text-base text-xl sm:text-lg mx-w-2xl mx-auto">
                                     Take a look at our payment plans, we have utmost confidence our options would fit your needs.
                                 </p>
                             </div>
             
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-6">
                                 {plans.map((plan, key) => (
                                     <div key={key} className={`relative bg-gradient-to-b from-white to-grey-600 backdrop-blur-sm border rounded-xl sm:rounded-2xl p-6 sm:p-8 transition-all duration-300 overflow-visible group flex flex-col h-full ${
                                         plan.mostPopular 
                                         ? "border-green-800 shadow-2xl shadow-green-800 lg:scale-105" 
                                         : "border-green-600 hover:border-green-300"
                                         }`}
                                     >
                                         <div className="absolute inset-0 bg-gradient-to-br from-blue-300 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-x-full -translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 pointer-events-none rounded-lg" />
             
                                         {plan.mostPopular && (
                                             <div className="absolute -top-2 sm:-top-3 left-1/2 transform -translate-x-1/2 z-10">
                                                 <div className="flex items-center space-x-1 px-3 sm:px-4 py-1 sm:py-1.5 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                                                     <Star className="w-3 h-3 sm:w-3 sm:h-3 fill-white" />
                                                     <span>Most Popular</span>
                                                 </div>
                                             </div>
                                         )}
             
                                         <div className="text-center mb-6 sm:mb-8">
                                            <h3 className="text-xl sm:text-2xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">{plan.name}</h3>
                                            <p className="text-green-800 text-xs sm:text-sm mb-3 sm:mb-4">{plan.description}</p>
                                            <div className="flex items-baseline justify-center">
                                             <span className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                                 {plan.price}
                                             </span>
                                            </div>
                                         </div>
             
                                         <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-row">
                                            {plan.features.map((feature, featureKey) => (
                                             <li key={featureKey} className="flex items-start space-x-2 sm:space-x-3">
                                                 <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-green-800 flex items-center justify-center mt-0.5">
                                                     <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400"/>
                                                 </div>
                                                 <span className="text-green-800 text-sm sm:text-base">{feature}</span>
                                             </li>
                                            ))}
                                         </ul>
             
                                         <button className={`w-full py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-semibold transition-all duration-300 mt-auto hover:scale-102 cursor-pointer text-sm sm:text-base ${
                                             plan.mostPopular
                                              ? "bg-gradient-to-b from-blue-600 to cyan-600"
                                              : "bg-gradient-to-b from-blue-400 to cyan-400 border border-cyan-400 hover:bg-white/10"
                                         }`}>
                                              Get Started
                                         </button>    
                                     </div>
                                 ))}
                             </div>
                         </div>
                     </section>
          </div>

          <div className="Footer">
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
          </div>    
        </div>
    )

  
}

export default Home
import React from 'react'
import { Star } from 'lucide-react'
import { Check } from 'lucide-react'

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

const Pricing = () => {
    return (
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
    )
}

export default Pricing
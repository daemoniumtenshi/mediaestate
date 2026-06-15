import { Dessert } from 'lucide-react';
import React from 'react'
import image1 from '../../assets/sample1.jpg'
import image2 from '../../assets/sample2.jpg'
import image3 from '../../assets/sample3.jpg'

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

const Features = () => {
    return (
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
    )
}

export default Features
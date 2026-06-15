import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useForm } from "react-hook-form"

const Auth = () => {
    const [isLoginMode, setIsLoginMode] = useState(false);
    const [password, setPassword] = useState(false);
    const [password2, setPassword2] =useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
    }= useForm();

function onSubmit(e) {
    alert("signed up")
}

    return (
        <div>
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-green-500/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-14" sm:h-16 md:h-20>
                    {/* Nav Links */}
                    <div className=" md:flex items-center space-x-6 lg:space-x-8">
                        <Link to="/" className="text-white hover:text-green-950 text-sm lg:text-base">
                          <ArrowLeft size={25}/>
                        </Link>
                    </div>
                </div>
        </div>
        </nav>        
            
                
        <div className="gird w-[100%] h-screen place-items-center"> 

        <div className="w-[430px] bg-white p-8 rounded-2xl shadow-lg mt-15">
            <div className="flex justify-center mb-4">
                <h2 className="text-3xl font-semibold text-center text-green-900">{isLoginMode ? "Login" : "Sign Up"} </h2>
            </div>

            <div className="relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden">
                <button onClick={()=> setIsLoginMode(true)} className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? "text-white" : "text-black"}`}>
                    Login
                </button>
                <button onClick={()=> setIsLoginMode(false)} className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? "text-white" : "text-black"}`}>
                    Sign Up
                </button>
                <div className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-green-700 via-green-600 to-green-300 ${isLoginMode ? "left-0" : "left-1/2"} transition-all`}></div>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            
                { !isLoginMode && (
                    <div>
                    <input type="text" id="firstName" placeholder="First Name" {...register("firstName"), {required: "First name is required"}} className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-600 placeholder-gray-400 text-green-800" />
                    {errors.firstName && <span className="text-red-600">{errors.firstName.message}</span>}
                    </div>
                )}
                                
                { !isLoginMode && (
                    <div>
                    <input type="text" id="lastName" placeholder="Last Name" {...register("lastName"), {required: "Last name is required"}} className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-600 placeholder-gray-400 text-green-800" />
                    {errors.lastName && (<span className="text-red-600">{errors.lastName.message}</span>)}
                    </div>
                )}
                

                <div>
                <input type="email" id="email" placeholder="Email Address" {...register("email"), {required: "Email is required"}} className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-600 placeholder-gray-400 text-green-800" />
                {errors.email && (<span className="text-red-600">{errors.email.message}</span>)}
                </div>

                
                {!isLoginMode && (
                    <div>
                    <input type="tel" id="phoneNumber" placeholder="Phone Number" {...register("phoneNumber", {required: "Phone number is required", minLength: {value: 11, message: "Password must be at least 11 characters"}, maxLength: {value: 14, message: "Phone number must be less than 15 characters"},})} className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-600 placeholder-gray-400 text-green-800" />
                    {errors.phoneNumber && (<span className="text-red-600">{errors.phoneNumber.message}</span>)}
                    </div>
                )}
                

                <div className="relative">
                <input type={password ? "text" : "password"} id="password" placeholder="Password" {...register("password", {required: "Password is required", minLength: {value: 6, message: "Password must be at least 6 characters", }, maxLength: {value: 12, message: "Password must be less than 13 characters", },})} className=" form-input w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-600 placeholder-gray-400 text-green-800" />
                {errors.password && (<span className="text-red-600">{errors.password.message}</span>)}
                <div onClick={()=> {
                    setPassword(!password)
                }}
                className="absolute left-83 top-3"
                >
                    {password ? (
                    <EyeOff className="text-black" size={25}/>
                    ) : (
                    <Eye className="text-black" size={25}/>
                    )}
                </div>
                </div>

                {!isLoginMode && (
                <div className="relative">
                <input type={password2 ? "text" : "password"} id="confirmPassword" placeholder="Confirm Password" {...register("confirmPassword", {required: "Password confirmation is required", minLength: {value: 6, message: "Password must be at least 6 characters"}, maxLength: {value: 12, message: "Password must be less than 13 characters"},})} className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-600 placeholder-gray-400 text-green-800" />
                {errors.confirmPassword && (<span className="text-red-600">{errors.confirmPassword.message}</span>)}
                <div onClick={()=> {
                    setPassword2(!password2)
                }}
                className="absolute left-83 top-3"
                >
                    {password2 ? (
                    <EyeOff className="text-black" size={25}/>
                    ) : (
                    <Eye className="text-black" size={25}/>
                    )}
                </div>
                </div>
                )}  
                

                
                {isLoginMode && (
                    <div className="text-right">
                        <p className="text-green-600 hover:underline">Forgot Password</p>
                    </div>
                )}

                <button type="submit" className="w-full p-3 bg-gradient-to-r from-green-700 via-green-600 to-green-300 text-color-white rounded-full text-lg font-medium hover:opacity-90 transition">
                    {isLoginMode ? "Login" : "Sign Up"}
                </button>

                <p className="text-center text-gray-600">{isLoginMode ? "Don't have an account..?" : "Already have an account..?"}
                    <a href="#" onClick={(e)=> setIsLoginMode(!isLoginMode)} className="text-green-600 hover:underline">
                        {isLoginMode ? "Signup now" : "Login"}
                    </a>
                </p>


            </form>
        </div>
        </div>
        </div>
    )
}

export default Auth
import { useState, useEffect } from "react";
import { supabase } from "../../config/supabase-config";
import { useNavigate, Link } from "react-router-dom";
import {toast} from "react-toastify"

export const Login = () => {
  useEffect(() => {
    if (localStorage.getItem("isLogin") == "true") {
      navigate("/admin");
    }
  }, []);

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let navigate = useNavigate();
  
  let LoginFunc = async () => {
    if (email.trim() == "" || password.trim() == "") return;
    if (email == "admin@gmail.com" && password == "admin@123") {
      console.log("send to dashbaord");
      localStorage.setItem("isLogin", true);
      toast("logged in as admin",{type:"success"})
      setTimeout(()=>{
        navigate("/admin");
      },2000)
    } else {
      console.log("all is ok");
      let {data, error} = await supabase.auth.signInWithPassword({email,password});
      if(error){
      console.log(error)
      toast(error.message,{type:"error"})
      }
      if(data){
       console.log(data)
       toast("Logged in as user successfully!",{type:"success"})
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Please sign in to your account</p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          {/* Email Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <input
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gmail.com"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                value={email}
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none  focus:ring-indigo-500 focus:border-transparent transition duration-200"
                value={password}
              />
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="text-right">
            <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            onClick={LoginFunc}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-200 transform hover:scale-[1.02] shadow-md"
          >
            Sign In
          </button>

          {/* Signup Link */}
          <div className="text-center pt-4">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link to="/signup" className="text-indigo-600 hover:text-indigo-700 font-semibold hover:underline">
                Go to Signup
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
import React from "react";
import { useNavigate } from "react-router-dom";

import { assets } from "../assets/assets";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-white">
      {/* Container for content */}
      <div className="container flex flex-col items-center px-6 py-20 mx-auto md:flex-row">
        
        {/* Left Section - Text Content */}
        <div className="text-center md:w-1/2 md:text-left">
          <h1 className="text-5xl font-bold leading-tight text-gray-900">
            Organizing Hackathons with <span className="text-blue-600">HackFusion</span> Platform
          </h1>
          <p className="mt-6 text-xl text-gray-600">
            We help companies and individuals innovate faster and build better products using real user rapid iterations.
          </p>
          <h2 className="mt-8 text-2xl font-semibold">I want to organize..</h2>

          {/* Buttons */}
          <div className="flex flex-col mt-6 space-y-4 md:flex-row md:space-y-0 md:space-x-6">
            <button
              className="px-8 py-4 text-lg font-semibold text-white transition rounded-lg shadow-md bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90"
              onClick={() => navigate("/hackathons/add-hackathon")}
            >
            Organise Hackathon
            </button>
          </div>
        </div>

        {/* Right Section - Illustration */}
        <div className="flex justify-center mt-20 md:w-1/2">
          <img src={assets.organiser1} alt="Organizing Hackathons" className="w-2/3 max-w-md md:w-1/2" />
        </div>
      </div>

      {/* 3-Step Hackathon Creation Section */}
      <section className="py-20 bg-gray-100">
        <div className="container px-6 mx-auto text-center">
          <h2 className="mb-12 text-4xl font-bold text-gray-900">3-Step Hackathon Creation</h2>
          
          <div className="grid justify-center grid-cols-1 gap-12 md:grid-cols-3">
            {/* Step 1 */}
            <div className="w-full p-8 mx-auto bg-white shadow-lg rounded-2xl md:w-96">
              <h3 className="text-2xl font-semibold text-blue-600">Step 1: Create Your Hackathon</h3>
              <p className="mt-4 text-lg text-gray-600">
                Get ready with your hackathon website and registration process in less than 5 minutes.
              </p>
            </div>

            {/* Step 2 */}
            <div className="w-full p-8 mx-auto bg-white shadow-lg rounded-2xl md:w-96">
              <h3 className="text-2xl font-semibold text-purple-600">Step 2: Seamless Registration</h3>
              <p className="mt-4 text-lg text-gray-600">
                Participants can register and <br/>form teams effortlessly with just <br/>a single click.
              </p>
            </div>

            {/* Step 3 */}
            <div className="w-full p-8 mx-auto bg-white shadow-lg rounded-2xl md:w-96">
              <h3 className="text-2xl font-semibold text-blue-800">Step 3: Dynamic Dashboard</h3>
              <p className="mt-4 text-lg text-gray-600">
                Manage registrations, submissions, and teams all in one place with detailed statistics.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
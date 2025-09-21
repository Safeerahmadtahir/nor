"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-700 mb-6">
    Artificial Intelligence (AI) is a branch of computer science that enables machines to mimic human intelligence by learning from data, recognizing patterns, and making decisions. It powers technologies like virtual assistants, self-driving cars, and recommendation systems, transforming industries by automating tasks, improving efficiency, and providing insights that were previously impossible for humans to achieve alone.

      </p>
      <img
        src="/ro.jpg"
        alt="Hero"
        className="w-80 h-60 object-cover rounded-xl shadow-lg"
      />
    </div>
  );
};

export default Home;

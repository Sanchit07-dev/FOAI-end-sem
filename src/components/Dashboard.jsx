import { useEffect } from "react";
import Navbar from "./Layout/Navbar";
import ISSMap from "./ISS/ISSMap";
import ISSSpeedChart from "./Charts/ISSSpeedChart";
import AstronautsList from "./ISS/AstronautsList";
import NewsFilters from "./News/NewsFilters";
import NewsGrid from "./News/NewsGrid";
import NewsChart from "./Charts/NewsChart";
import ChatbotWindow from "./Chatbot/ChatbotWindow";
import { Toaster } from "react-hot-toast";

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300 bg-[#f5f1e8] text-[#1f2937] dark:bg-[#081028] dark:text-white">
      <Navbar />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* ISS Section */}
        <section>
          <div className="mb-6 border-b border-[#d8cfc0] dark:border-slate-700 pb-2">
            <h1 className="text-3xl font-extrabold text-[#1f2937] dark:text-white">Live ISS Tracking</h1>
            <p className="text-[#6b7280] dark:text-slate-400 mt-1">Real-time coordinates, speed, and astronauts in space.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="bg-[#f8f4ec] border border-[#d8cfc0] shadow-sm dark:bg-[#14213d] dark:border-slate-700 rounded-xl p-4 transition-colors">
                <h2 className="text-lg font-bold mb-3 text-[#1f2937] dark:text-white uppercase tracking-wider text-xs opacity-70">Live Trajectory Map</h2>
                <ISSMap />
              </div>
              <div className="bg-[#f8f4ec] border border-[#d8cfc0] shadow-sm dark:bg-[#14213d] dark:border-slate-700 rounded-xl p-4 transition-colors">
                <h2 className="text-lg font-bold mb-3 text-[#1f2937] dark:text-white uppercase tracking-wider text-xs opacity-70">Speed Analysis (km/h)</h2>
                <ISSSpeedChart />
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <AstronautsList />
            </div>
          </div>
        </section>

        {/* News Section */}
        <section>
          <div className="mb-6 border-b border-[#d8cfc0] dark:border-slate-700 pb-2">
            <h1 className="text-3xl font-extrabold text-[#1f2937] dark:text-white">Science & Space News</h1>
            <p className="text-[#6b7280] dark:text-slate-400 mt-1">Latest headlines from around the world.</p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-6 mb-8 relative">
            <div className="lg:w-3/4 flex-1">
              <NewsFilters />
              <NewsGrid />
            </div>
            <div className="lg:w-1/4">
              <div className="sticky top-24">
                <NewsChart />
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#f8f4ec] border-t border-[#d8cfc0] dark:bg-[#081028] dark:border-slate-800 py-6 mt-auto transition-colors">
        <div className="max-w-7xl mx-auto px-4 text-center text-[#6b7280] dark:text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} ISS & News Dashboard. Powered by React, Vite, and Tailwind.</p>
        </div>
      </footer>

      {/* Chatbot & Toasts */}
      <ChatbotWindow />
      <Toaster position="top-right" />
    </div>
  );
};

export default Dashboard;

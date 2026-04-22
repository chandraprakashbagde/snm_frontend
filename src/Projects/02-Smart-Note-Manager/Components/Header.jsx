import React from 'react';

const Header = ({ onNewNoteClick = () => {} }) => {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 relative z-10">
            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="p-4 bg-white/20 rounded-2xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.12)] w-max">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                </div>
                <div className="mt-2 sm:mt-0">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
                        Smart Notes
                    </h1>
                    <p className="mt-2 text-indigo-100 text-base sm:text-lg font-medium opacity-90 max-w-xl">
                        Organize, track, and streamline your workflow with unparalleled elegance.
                    </p>
                </div>
            </div>
            <div className="mt-8 md:mt-0 flex">
                <button onClick={onNewNoteClick} className="flex items-center gap-2 px-7 py-3.5 bg-white text-indigo-600 font-bold rounded-xl shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)] border border-transparent hover:bg-slate-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out focus:ring-4 focus:ring-indigo-300/50 focus:outline-none">
                    <svg className="w-5 h-5 -ml-1 text-indigo-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path>
                    </svg>
                    New Note
                </button>
            </div>
        </div>
    );
};

export default Header;

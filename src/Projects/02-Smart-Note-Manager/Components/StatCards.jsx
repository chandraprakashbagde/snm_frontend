import React from 'react';

const StatCards = ({ notes = [] }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center justify-between group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all ease-in-out duration-300 hover:-translate-y-1">
                <div>
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Total Notes</p>
                    <p className="text-3xl font-extrabold text-slate-800">{notes.length}</p>
                </div>
                <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-500 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center justify-between group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all ease-in-out duration-300 hover:-translate-y-1">
                <div>
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">High Priority</p>
                    <p className="text-3xl font-extrabold text-slate-800">{notes.filter(n => n.priority === 'High').length}</p>
                </div>
                <div className="p-4 bg-rose-50 rounded-2xl text-rose-500 group-hover:scale-110 group-hover:bg-rose-100 transition-all duration-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center justify-between group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all ease-in-out duration-300 hover:-translate-y-1">
                <div>
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Categories</p>
                    <p className="text-3xl font-extrabold text-slate-800">{new Set(notes.map(n => n.category)).size}</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-2xl text-amber-500 group-hover:scale-110 group-hover:bg-amber-100 transition-all duration-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                </div>
            </div>
        </div>
    );
};

export default StatCards;

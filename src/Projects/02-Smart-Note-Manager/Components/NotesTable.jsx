import React from 'react';

const NotesTable = ({ notes = [], onEdit = () => {}, onDelete = () => {} }) => {
  const getPriorityStyles = (priority) => {
    const p = priority?.toLowerCase() || '';
    if (p === 'alert' || p === 'high') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (p === 'medium') return 'bg-amber-50 text-amber-700 border-amber-200';
    if (p === 'low') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    return 'bg-gray-50 text-gray-700 border-gray-200';
  };

  return (
    <div className="w-full mt-8 rounded-2xl shadow-sm border border-gray-200/60 bg-white overflow-hidden transition-all hover:shadow-md">
      <div className="overflow-auto max-h-[calc(100vh-380px)] scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
        <table className="w-full text-left border-collapse relative">
          <thead className="sticky top-0 z-20 bg-gray-50 shadow-sm">
            <tr className="border-b border-gray-200/80">
              <th className="px-6 py-5 font-semibold text-gray-500 uppercase tracking-widest text-xs bg-gray-50">Title</th>
              <th className="px-6 py-5 font-semibold text-gray-500 uppercase tracking-widest text-xs bg-gray-50">Description</th>
              <th className="px-6 py-5 font-semibold text-gray-500 uppercase tracking-widest text-xs bg-gray-50">Category</th>
              <th className="px-6 py-5 font-semibold text-gray-500 uppercase tracking-widest text-xs bg-gray-50">Priority</th>
              <th className="px-6 py-5 font-semibold text-gray-500 uppercase tracking-widest text-xs text-right bg-gray-50">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/80 text-sm">
            {notes.length > 0 ? (
              notes.map((note, index) => (
                <tr key={index} className="hover:bg-blue-50/30 transition-colors duration-200 group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-semibold text-gray-800">{note.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-600 line-clamp-2 max-w-md" title={note.description}>{note.description}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100/50">
                      {note.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold border ${getPriorityStyles(note.priority)}`}>
                      {note.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                        <button onClick={() => onEdit(note)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Edit Note">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        </button>
                        <button onClick={() => onDelete(note)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Delete Note">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-16 h-16 mb-4 rounded-full bg-gray-50 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                    </div>
                    <p className="text-base font-semibold text-gray-700">No notes yet</p>
                    <p className="text-sm text-gray-500 mt-1">Add a note to see it displayed here.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NotesTable;

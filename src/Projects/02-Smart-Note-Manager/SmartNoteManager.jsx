import React, { useEffect, useState } from 'react';
import NotesTable from './Components/NotesTable';
import Header from './Components/Header';
import StatCards from './Components/StatCards';
import SaveUpdateNote from './Components/SaveUpdateNote';
import Pagination from './Components/Pagination';

import axios from "../../Utils/axios.js"
import Swal from 'sweetalert2';

const SmartNoteManager = () => {
    // Popup state
    const [popupState, setPopupState] = useState({
        isOpen: false,
        mode: 'save',
        selectedNote: null
    });

    // Dummy data to demonstrate the table design
    const [notes, setNotes] = useState([]);

    const [paginationState, setPaginationState] = useState({ currentPage: 1, limit: 10 });
    const [counts, setCounts] = useState({ totalPages: 0, total: 0 })

    useEffect(() => {
        axios.get(`/snm/fetch_notes?limit=${paginationState.limit}&offset=${paginationState.limit * (paginationState.currentPage - 1)}`).then(resp => {
            setNotes(resp.data)
            setCounts({
                total: resp.pagination.total,
                totalPages: resp.pagination.totalPages
            })
        })
    }, [paginationState])

    const onSaveUpdate = (data) => {
        if (popupState.mode === 'save') {
            axios.post("/snm/create_note", data).then((resp) => {
                if (resp.status) {
                    setNotes(prev => [data, ...prev]);
                    setPopupState(prev => ({ ...prev, isOpen: false }));
                }
            })
        }
        else {
            axios.put("/snm/update_note", { ...data, id: popupState.selectedNote.id }).then((resp) => {
                if (resp.status) {
                    setNotes(prev => {
                        const index = prev.findIndex(n => n.id == popupState.selectedNote.id)
                        prev[index] = resp.data.updatedRow;
                        return prev
                    });
                    setPopupState(prev => ({ ...prev, isOpen: false }));
                }
            })
        }
    }

    const handleDeleteNote = (note) => {
        console.log("note", note)
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#4f46e5',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete("/snm/delete_note/" + note.id).then((resp) => {
                    if (resp.status) {
                        setNotes(prev => prev.filter(n => n.id !== note.id));
                        Swal.fire(
                            'Deleted!',
                            'Your note has been deleted.',
                            'success'
                        );
                    } else {
                        Swal.fire(
                            'Error!',
                            'Failed to delete the note.',
                            'error'
                        );
                    }
                }).catch(err => {
                    Swal.fire(
                        'Error!',
                        'Something went wrong adding deleting note.',
                        'error'
                    );
                });
            }
        });
    }

    return (
        <div className="relative min-h-screen bg-[#f4f7f9] text-slate-800 font-sans selection:bg-indigo-100 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 inset-x-0 h-[450px] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 rounded-b-[4rem] shadow-2xl z-0 overflow-hidden">
                {/* Decorative Blobs */}
                <div className="absolute -top-20 -left-20 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute top-20 -right-20 w-[30rem] h-[30rem] bg-white opacity-10 rounded-full blur-3xl"></div>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 z-10 relative">
                {/* Header Section */}
                <Header onNewNoteClick={() => {
                    setPopupState({
                        isOpen: true,
                        mode: 'save',
                        selectedNote: null
                    });
                }} />

                {/* Stat Cards Row */}
                <StatCards notes={notes} />

                {/* Table Container */}
                <div className="bg-white p-3 sm:p-5 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-50 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3"></div>
                    <div className="mb-4 mt-2 px-3 flex justify-between items-end">
                        <h2 className="text-xl font-bold text-slate-800">Recent Notes</h2>
                        <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full cursor-pointer hover:bg-indigo-100 transition-colors">View All</span>
                    </div>
                    <NotesTable notes={notes.sort((a, b) => new Date(b.updated_on) - new Date(a.updated_on))} onEdit={notes => setPopupState({
                        isOpen: true,
                        selectedNote: notes,
                        mode: "edit"
                    })} onDelete={handleDeleteNote}
                    />
                    <Pagination
                        currentPage={paginationState?.currentPage}
                        totalPages={counts?.totalPages}
                        onPageChange={page => setPaginationState(prev => ({ ...prev, currentPage: page }))}
                    />
                </div>
            </main>

            {
                popupState.isOpen && <SaveUpdateNote
                    isOpen={popupState.isOpen}
                    onClose={() => setPopupState(prev => ({ ...prev, isOpen: false }))}
                    mode={popupState.mode}
                    initialData={popupState.selectedNote}
                    onSave={onSaveUpdate}
                />
            }

        </div>
    );
};

export default SmartNoteManager;
import React, { useEffect } from "react";
import "./guestWarning.css";
import {
    ShieldCheck,
    X,
    Cloud,
    Lock,
    Clock,
    AlertTriangle
} from 'lucide-react';

function GuestWarningInfo({updateState}) {

    return (
        <>
            {/* Background Overlay */}
            <div className="modal-overlay"></div>

            {/* The Modal */}
            <div className="modal">
                <div className="modal-content">
                    {/* Header */}
                    <div className="modal-header">
                        <div className="modal-header-left">
                            <div className="header-icon">
                                <ShieldCheck size={22} />
                            </div>
                            <div>
                                <div className="notice-text">NOTICE</div>
                                <h2 className="modal-title">You're in Guest Mode</h2>
                            </div>
                        </div>
                        <button onClick={()=>{updateState({showWarning:false})}} className="close-button">
                            <X size={24} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="modal-body">
                        <p className="modal-description">
                            You are currently browsing as a <span className="font-semibold">Guest</span>. Task Manager is
                            available, but without an account your experience is limited.
                        </p>

                        {/* Limitations */}
                        <div className="limitations">
                            {/* Item 1 */}
                            <div className="limitation-card">
                                <div className="flex gap-3">
                                    <div className="card-icon">
                                        <Cloud size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="card-title">No data persistence</div>
                                        <p className="card-text">Tasks are stored in memory only and will be lost when you close or refresh the page.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Item 2 */}
                            <div className="limitation-card">
                                <div className="flex gap-3">
                                    <div className="card-icon">
                                        <Lock size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="card-title">No sync across devices</div>
                                        <p className="card-text">Your tasks won't be accessible from other devices or browsers.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Item 3 */}
                            <div className="limitation-card">
                                <div className="flex gap-3">
                                    <div className="card-icon">
                                        <Clock size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="card-title">Session expires on close</div>
                                        <p className="card-text">All progress resets when you end your session — nothing is saved to an account.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Item 4 */}
                            <div className="limitation-card">
                                <div className="flex gap-3">
                                    <div className="card-icon">
                                        <AlertTriangle size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="card-title">Limited features</div>
                                        <p className="card-text">Collaboration, reminders, and priority tagging require a signed-in account.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="modal-footer">
                        <button onClick={() => { updateState({showWarning:false}) }} className="btn btn-secondary">
                            Continue as Guest
                        </button>
                        <button onClick={() => { }} className="btn btn-primary">
                            Login
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
export default GuestWarningInfo;
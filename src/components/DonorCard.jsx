import { useState } from 'react';

import './DonorCard.css';

const DonorCard = ({ donor, onRequestHelp, requestStatus }) => {
    const isRequested = requestStatus === 'requested';
    const isAvailable = donor.isAvailable;

    return (
        <div className={`donor-card ${!isAvailable ? 'unavailable' : ''}`}>
            <div className="card-header">
                <div className="avatar-wrapper">
                    <div className="avatar">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                    </div>
                    {isAvailable && <div className="status-indicator online"></div>}
                </div>
                <div className="card-title">
                    <h3 className="donor-name">{donor.name}</h3>
                    <span className={`badge ${isAvailable ? 'badge-success' : 'badge-error'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="badge-icon"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                        {isAvailable ? 'Available Now' : 'Currently Unavailable'}
                    </span>
                </div>
            </div>

            <div className="card-body">
                <div className="info-row">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="info-icon text-blood"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" /></svg>
                    <div className="info-content">
                        <span className="info-label">Blood Group</span>
                        <span className="info-value blood-group">{donor.bloodGroup}</span>
                    </div>
                </div>

                <div className="info-row">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="info-icon text-muted"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                    <div className="info-content">
                        <span className="info-label">Location</span>
                        <span className="info-value">{donor.city}</span>
                    </div>
                </div>
            </div>

            <div className="card-footer">
                <button
                    className={`btn ${isRequested ? 'btn-success btn-requested' : 'btn-primary'} request-btn`}
                    onClick={() => onRequestHelp(donor.id)}
                    disabled={!isAvailable || isRequested}
                >
                    {isRequested ? (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
                            Request Sent
                        </>
                    ) : (
                        'Request Help'
                    )}
                </button>
            </div>
        </div>
    );
};

export default DonorCard;

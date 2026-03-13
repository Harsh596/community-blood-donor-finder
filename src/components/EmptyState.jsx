import './EmptyState.css';

const EmptyState = ({ searchQuery, selectedGroup }) => {
    return (
        <div className="empty-state">
            <div className="empty-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="empty-icon"><path d="M18 21a8 8 0 0 0-16 0" /><circle cx="10" cy="8" r="5" /><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" /></svg>
            </div>
            <h3 className="empty-title">No Donors Found</h3>
            <p className="empty-desc">
                We couldn't find any donors matching
                {searchQuery && <span className="highlight"> "{searchQuery}"</span>}
                {selectedGroup !== 'All' && <span> with blood group <span className="highlight">{selectedGroup}</span></span>}
                .
            </p>
            <p className="empty-suggestion">Try adjusting your search criteria or selecting a different blood group.</p>
        </div>
    );
};

export default EmptyState;

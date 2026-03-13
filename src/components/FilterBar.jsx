import './FilterBar.css';

const FilterBar = ({
    bloodGroups,
    selectedGroup,
    onGroupChange,
    searchQuery,
    onSearchChange,
    sortByAvailability,
    onSortToggle
}) => {
    return (
        <div className="filter-section">
            <div className="filter-container">
                <div className="search-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="search-icon"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                    <input
                        type="text"
                        placeholder="Search donors by city..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="search-input"
                    />
                </div>
                <div className="controls-group">
                    <div className="filter-dropdown-wrapper">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="filter-icon"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>
                        <select
                            value={selectedGroup}
                            onChange={(e) => onGroupChange(e.target.value)}
                            className="filter-dropdown"
                        >
                            <option value="All">All Blood Groups</option>
                            {bloodGroups.map(group => (
                                <option key={group} value={group}>{group}</option>
                            ))}
                        </select>
                    </div>
                    <button
                        className={`sort-btn ${sortByAvailability ? 'active' : ''}`}
                        onClick={onSortToggle}
                        aria-label="Sort by availability"
                        title="Sort by availability"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 16-4 4-4-4" /><path d="M17 20V4" /><path d="m3 8 4-4 4 4" /><path d="M7 4v16" /></svg>
                        <span className="sort-text">Availability</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;

import './Header.css';

const Header = ({ availableCount }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo-container">
          <div className="logo-icon">
            {/* Main Logo Stuff Here */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="heart-icon pulse"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </div>
          <div>
            <h1 className="logo-text">Donate Blood</h1>
            <p className="logo-subtext">Community Donor Network</p>
          </div>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <span className="stat-value">{availableCount}</span>
            <span className="stat-label">Available Donors</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

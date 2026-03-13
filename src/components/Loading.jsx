import './Loading.css';

const Loading = () => {
    return (
        <div className="loading-container">
            <div className="loader">
                <svg viewBox="0 0 50 50" className="spinner">
                    <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
                </svg>
            </div>
            <p className="loading-text">Finding donors near you...</p>
        </div>
    );
};

export default Loading;

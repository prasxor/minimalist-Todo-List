import React from 'react';
import './MobileRestrictedView.css';

const MobileRestrictedView = () => {
    return (
        <div className="mobile-restricted-container">
            <div className="mobile-restricted-content">
                <div className="icon-container">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="64"
                        height="64"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                        <line x1="8" y1="21" x2="16" y2="21"></line>
                        <line x1="12" y1="17" x2="12" y2="21"></line>
                    </svg>
                </div>
                <h1>Desktop Mode Required</h1>
                <p>This application is designed for desktop use only.</p>
                <p className="sub-text">Please open this page on a desktop or laptop computer, or maximize your browser window.</p>
            </div>
        </div>
    );
};

export default MobileRestrictedView;

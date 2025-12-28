import React from 'react';
import './CheckBox.css';

const CheckBox = ({ id, checked, onChange }) => {
  return (
    <div className="checkbox-wrapper">
      <div className="container">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          style={{ display: 'none' }}
        />
        <label htmlFor={id} className="check">
          <svg width="18px" height="18px" viewBox="0 0 18 18">
            <path d="M 1 9 L 1 9 c 0 -5 3 -8 8 -8 L 9 1 C 14 1 17 5 17 9 L 17 9 c 0 4 -4 8 -8 8 L 9 17 C 5 17 1 14 1 9 L 1 9 Z" />
            <polyline points="1 9 7 14 15 4" />
          </svg>
        </label>
      </div>
    </div>
  );
};

export default CheckBox;

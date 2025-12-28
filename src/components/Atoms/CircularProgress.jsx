import React from 'react';

export const CircularProgress = ({
    value,
    size = '100px',
    thickness = '10px',
    color = '#3b82f6',
    trackColor = '#e2e8f0',
    capIsRound = false,
    children,
    ...props
}) => {
    const sizeVal = parseFloat(size);
    const thicknessVal = parseFloat(thickness);
    const radius = (sizeVal - thicknessVal) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (value / 100) * circumference;

    return (
        <div
            style={{
                width: size,
                height: size,
                position: 'relative',
                display: 'inline-block',
                verticalAlign: 'middle'
            }}
            {...props}
        >
            <svg
                viewBox={`0 0 ${sizeVal} ${sizeVal}`}
                width={size}
                height={size}
                style={{ transform: 'rotate(-90deg)' }}
            >
                <circle
                    cx={sizeVal / 2}
                    cy={sizeVal / 2}
                    r={radius}
                    stroke={trackColor}
                    strokeWidth={thicknessVal}
                    fill="none"
                />
                <circle
                    cx={sizeVal / 2}
                    cy={sizeVal / 2}
                    r={radius}
                    stroke={color}
                    strokeWidth={thicknessVal}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap={capIsRound ? 'round' : 'butt'}
                    style={{ transition: 'stroke-dashoffset 0.3s ease' }}
                />
            </svg>
            {children}
        </div>
    );
};

export const CircularProgressLabel = ({ children, style, ...props }) => {
    return (
        <div
            style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                width: '100%',
                ...style,
                ...props
            }}
        >
            {children}
        </div>
    );
};

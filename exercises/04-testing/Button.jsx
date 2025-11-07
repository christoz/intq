import React from 'react';

/**
 * Simple Button component
 * Used for Exercise 4 - Testing
 */
function Button({ onClick, disabled = false, children, variant = 'primary' }) {
    const className = `btn btn-${variant}`;
    
    return (
        <button 
            className={className}
            onClick={onClick} 
            disabled={disabled}
        >
            {children}
        </button>
    );
}

export default Button;

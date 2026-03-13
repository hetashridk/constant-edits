import React from 'react';

const Logo = ({ className = "w-10 h-10" }) => {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Background Circle */}
            <circle cx="50" cy="50" r="48" fill="#0C141C" />

            {/* Inner Circle Border */}
            <circle cx="50" cy="50" r="45" stroke="#D4AF37" strokeWidth="1.5" />

            {/* Curved Text - Top (CONSTANT) */}
            <path id="topCurve" d="M22,50 A28,28 0 0,1 78,50" fill="transparent" />
            <text className="font-bold uppercase" style={{ fontSize: '8px', letterSpacing: '0.2em' }} fill="#FDFBF7">
                <textPath href="#topCurve" startOffset="50%" textAnchor="middle">
                    CONSTANT
                </textPath>
            </text>

            {/* Decorative Trident Group Top */}
            <g transform="translate(50, 32) scale(0.6)" stroke="#D4AF37" strokeWidth="2">
                {/* Horizontal Lines */}
                <line x1="-20" y1="0" x2="-8" y2="0" />
                <line x1="8" y1="0" x2="20" y2="0" />
                {/* Trident */}
                <path d="M-4,0 Q0,0 4,0 M0,0 L0,-10 M-4,-8 L0,-5 L4,-8" fill="none" strokeLinecap="round" />
            </g>

            {/* Script Text - Center (Constant) */}
            <text
                x="50"
                y="54"
                textAnchor="middle"
                className="italic"
                style={{
                    fontSize: '22px',
                    fontFamily: "'Brush Script MT', 'Dancing Script', cursive",
                    fontWeight: 'bold'
                }}
                fill="#FDFBF7"
            >
                Constant
            </text>

            {/* Decorative Trident Group Bottom */}
            <g transform="translate(50, 68) scale(0.6) rotate(180)" stroke="#D4AF37" strokeWidth="2">
                {/* Horizontal Lines */}
                <line x1="-20" y1="0" x2="-8" y2="0" />
                <line x1="8" y1="0" x2="20" y2="0" />
                {/* Trident */}
                <path d="M-4,0 Q0,0 4,0 M0,0 L0,-10 M-4,-8 L0,-5 L4,-8" fill="none" strokeLinecap="round" />
            </g>

            {/* Curved Text - Bottom (EDITS) */}
            <path id="bottomCurve" d="M25,50 A25,25 0 0,0 75,50" fill="transparent" />
            <text className="font-bold uppercase" style={{ fontSize: '8px', letterSpacing: '0.2em' }} fill="#FDFBF7">
                <textPath href="#bottomCurve" startOffset="50%" textAnchor="middle" side="right">
                    EDITS
                </textPath>
            </text>
        </svg>
    );
};

export default Logo;

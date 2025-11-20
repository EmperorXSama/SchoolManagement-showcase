export function Logo(props) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 38.48 12.72"
            xmlns="http://www.w3.org/2000/svg"
            // Spread any external props (like className or style)
            {...props}
        >
            {/* --- ICON PART (Kept as is) --- */}
            <g>
                <path
                    d="m6.17,11.7c-.49-.53-1.27-1.24-2.38-1.85-1.18-.65-2.52-.92-3.3-1.04-.08-.01-.13-.08-.13-.15V.52c0-.1.08-.17.18-.15.72.11,1.92.55,2.99,1.04,1.27.57,2.14,1.34,2.64,1.85.4-.51,1.08-1.24,2.11-1.85,1.29-.77,2.76-.98,3.53-1.04.09,0,.17.06.17.15.08,2.85-.09,5.7,0,8.55"
                    fill="none"
                    stroke="#1683ab"
                    strokeWidth=".72"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                />
                <line
                    x1="6.18"
                    y1="7.37"
                    x2="6.18"
                    y2="3.25"
                    stroke="#1683ab"
                    strokeWidth=".72"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    fill="none"
                />
                <polygon
                    points="7.62 8.14 7.62 12.36 8.94 10.51 11.32 9.98 7.62 8.14"
                    fill="none"
                    stroke="#1683ab"
                    strokeWidth=".72"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <line
                    x1="10"
                    y1="12.1"
                    x2="8.94"
                    y2="10.51"
                    stroke="#1683ab"
                    strokeWidth=".72"
                    strokeLinecap="round"
                    strokeMiterlimit="10"
                    fill="none"
                />
            </g>

            {/* --- TEXT PART (FIXED) --- */}
            {/* The original text based on the path data appears to spell 'MAIN' or similar */}
            <text
                x="14" // Start position for the text
                y="8.1" // Vertical position (adjusted to align with the original text paths)
                fill="#333"
                fontSize="5.5" // Font size, adjusted for the original viewBox size (38.48 x 12.72)
                fontFamily="Arial, sans-serif" // A standard font for reliable rendering
                fontWeight="bold"
                // You may need to change the content below based on your logo's actual letters
            >
                InClass
            </text>
        </svg>
    );
}
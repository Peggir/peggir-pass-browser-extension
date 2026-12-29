type Props = {
    className: string,
};

// Should match public/icons/peggir-pass-icon.svg (bg-color is different)
const AppLogo = ({className}: Props) => {
    return (
        <svg
            viewBox={"0 0 128 128"}
            fill={"none"}
            aria-hidden={true}
            className={className}
        >
            <circle
                cx={64}
                cy={64}
                r={64}
                fill={"#111827"}
            />
            <g
                stroke={"#fff"}
                strokeWidth={6}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
            >
                <path d={"M22.5 78A44 44 0 1 1 67 108c-12 0-17-7-17-17V51"}/>
                <circle
                    cx={65}
                    cy={51}
                    r={15}
                />
                <path d={"M50 82h16"}/>
            </g>
        </svg>
    );
};

export default AppLogo;
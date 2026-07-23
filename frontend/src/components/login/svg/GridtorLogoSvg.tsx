interface Props {
    width?: number;
    height?: number;
}

export default function GridtorLogoSvg({
    width = 90,
    height = 90,
}: Props) {
    return (
        <svg
            width={width}
            height={height}
            viewBox="0 0 90 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
        </svg>
    );
}
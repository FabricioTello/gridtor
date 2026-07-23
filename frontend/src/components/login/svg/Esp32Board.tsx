export default function Esp32Board() {
    return (
        <div className="relative flex items-center justify-center">

            <svg
                width="220"
                height="420"
                viewBox="0 0 220 420"
            >
                {/* PCB */}

                <rect
                    x="35"
                    y="15"
                    width="150"
                    height="390"
                    rx="18"
                    fill="#0F172A"
                    stroke="#334155"
                    strokeWidth="2"
                />

                {/* Módulo WiFi */}

                <rect
                    x="60"
                    y="35"
                    width="100"
                    height="95"
                    rx="6"
                    fill="#C7CCD4"
                />

                <text
                    x="110"
                    y="75"
                    textAnchor="middle"
                    fontSize="15"
                    fill="#111827"
                    fontWeight="bold"
                >
                    ESP-32
                </text>

                <text
                    x="110"
                    y="96"
                    textAnchor="middle"
                    fontSize="8"
                    fill="#374151"
                >
                    WiFi + BLE
                </text>

                {/* Chip principal */}

                <rect
                    x="78"
                    y="185"
                    width="64"
                    height="64"
                    rx="4"
                    fill="#111827"
                />

                {/* Puerto USB */}

                <rect
                    x="82"
                    y="350"
                    width="56"
                    height="24"
                    rx="4"
                    fill="#D1D5DB"
                />

                {/* Pines Izquierda */}

                {
                    Array.from({ length: 18 }).map((_, i) => (

                        <rect
                            key={i}
                            x="20"
                            y={32 + i * 18}
                            width="12"
                            height="5"
                            rx="1"
                            fill="#CBD5E1"
                        />

                    ))
                }

                {/* Pines Derecha */}

                {
                    Array.from({ length: 18 }).map((_, i) => (

                        <rect
                            key={i}
                            x="188"
                            y={32 + i * 18}
                            width="12"
                            height="5"
                            rx="1"
                            fill="#CBD5E1"
                        />

                    ))
                }

            </svg>

        </div>
    );
}
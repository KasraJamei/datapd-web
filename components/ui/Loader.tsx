// components\ui\Loader.tsx
"use client";

import React from "react";

type LoaderProps = {
    message: string;
};

const Loader = ({ message }: LoaderProps) => {
    return (
        <div className="loader-wrapper">
            <div className="container_SevMini">
                <div className="loader">
                    <div className="inner one"></div>
                    <div className="inner two"></div>
                    <div className="inner three"></div>
                </div>
                <p className="loader-text mt-6 text-center">
                    {message.split("Datapd").map((part, index, arr) => (
                        <React.Fragment key={index}>
                            {part}
                            {index < arr.length - 1 && <span className="loader-brand">Datapd</span>}
                        </React.Fragment>
                    ))}
                </p>
            </div>
        </div>
    );
};

export default Loader;

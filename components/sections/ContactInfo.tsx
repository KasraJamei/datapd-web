// components/sections/ContactInfo.tsx
import { ReactNode } from "react";

type Props = {
    address: ReactNode;
    email: ReactNode;
    phone: ReactNode;
};

export default function ContactInfo({ address, email, phone }: Props) {
    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-1">
                <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-beige-500/20">
                        <svg
                            className="h-5 w-5 text-beige-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                        </svg>
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-medium text-porcelain-200">Address</p>
                        <p className="mt-1 text-sm text-porcelain-400">{address}</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-beige-500/20">
                        <svg
                            className="h-5 w-5 text-beige-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                        </svg>
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-medium text-porcelain-200">Email</p>
                        <p className="mt-1 text-sm text-porcelain-400">{email}</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-beige-500/20">
                        <svg
                            className="h-5 w-5 text-beige-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                        </svg>
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-medium text-porcelain-200">Phone</p>
                        <p className="mt-1 text-sm text-porcelain-400">{phone}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

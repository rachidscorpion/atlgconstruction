"use client";

import React from 'react';

// --- Individual Animated Icon Graphics ---

export const AdditionIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-blue" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 80 V40 L50 20 L80 40 V80 H20" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 80 V60 H80" strokeLinecap="round" strokeLinejoin="round" className="anim-pulse" />
        <path d="M80 80 V50 H95 V80 H80" strokeLinecap="round" strokeLinejoin="round" className="hover-slide-right" fill="currentColor" fillOpacity="0.1" />
        <circle cx="87" cy="45" r="3" className="anim-bounce" fill="currentColor" />
    </svg>
);

export const BasementIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-indigo" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M15 40 L50 15 L85 40 V65 H15 V40Z" strokeLinecap="round" />
        <rect x="15" y="65" width="70" height="25" rx="2" className="hover-fill-indigo" />
        <path d="M30 75 H70" strokeLinecap="round" className="anim-pulse" />
        <path d="M40 82 H60" strokeLinecap="round" />
    </svg>
);

export const BathroomIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-cyan" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M30 20 H70 V25 C70 45 30 45 30 25 V20Z" />
        <path d="M50 45 V85" />
        <path d="M40 85 H60" />
        <circle cx="45" cy="55" r="2" className="anim-bounce-delay-1" fill="currentColor" />
        <circle cx="55" cy="65" r="2" className="anim-bounce-delay-2" fill="currentColor" />
        <circle cx="48" cy="75" r="2" className="anim-bounce-delay-3" fill="currentColor" />
    </svg>
);

export const DrywallIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-slate" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="20" y="20" width="60" height="60" rx="2" />
        <path d="M20 50 H80" strokeDasharray="4 4" />
        <path d="M40 35 L60 35 L55 65 L35 65 Z" className="hover-slide-diag" fill="currentColor" fillOpacity="0.2" />
        <path d="M35 65 L45 85" className="hover-slide-diag" />
    </svg>
);

export const ElectricalIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-yellow" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M50 10 L30 55 H50 L40 90 L75 40 H55 L70 10 Z" fill="currentColor" fillOpacity="0.1" className="hover-fill-yellow" />
        <circle cx="50" cy="50" r="40" strokeDasharray="4 8" className="anim-spin-slow" />
    </svg>
);

export const PaintingIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-rose" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="30" y="20" width="40" height="30" rx="4" />
        <path d="M50 50 V80" />
        <path d="M40 80 H60" />
        <path d="M30 35 Q50 35 70 35" className="hover-stroke-rose" strokeWidth="8" strokeLinecap="round" />
        <path d="M20 20 V80" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
);

export const FlooringIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-amber" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 30 H80 V70 H20 Z" />
        <path d="M20 43 H80" />
        <path d="M20 56 H80" />
        <path d="M40 30 V43" />
        <path d="M60 43 V56" />
        <path d="M35 56 V70" />
        <rect x="25" y="75" width="50" height="5" rx="2" className="hover-lift" fill="currentColor" />
    </svg>
);

export const FramingIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-orange" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 80 V20 H80 V80" />
        <path d="M20 40 H80" />
        <path d="M50 20 V80" />
        <path d="M35 20 V80" />
        <path d="M65 20 V80" />
        <path d="M15 80 H85" strokeWidth="4" />
        <path d="M20 20 L50 40 L80 20" stroke="currentColor" strokeOpacity="0.3" />
    </svg>
);

export const KitchenIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-emerald" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="20" y="30" width="60" height="50" rx="2" />
        <path d="M20 55 H80" />
        <path d="M50 30 V80" />
        <circle cx="35" cy="42" r="3" fill="currentColor" className="hover-scale" />
        <circle cx="65" cy="42" r="3" fill="currentColor" className="hover-scale" />
        <path d="M30 70 H40 M60 70 H70" />
    </svg>
);

export const PlumbingIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-blue" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 30 H40 V70 H60 V50 H80" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="85" cy="50" r="4" fill="currentColor" className="anim-ping" />
        <path d="M50 70 V85" strokeDasharray="2 2" />
        <circle cx="50" cy="90" r="3" className="anim-bounce" fill="currentColor" />
    </svg>
);

export const RoofingIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-red" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M10 60 L50 20 L90 60" strokeWidth="4" />
        <path d="M25 45 V70 H75 V45" />
        <path d="M35 35 V25 H45 V35" className="hover-float-up" />
        <path d="M20 60 L30 60 M40 60 L50 60 M60 60 L70 60 M80 60 L90 60" strokeWidth="1" />
    </svg>
);

export const SidingIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-slate" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="25" y="20" width="50" height="60" rx="2" />
        {Array.from({ length: 6 }).map((_, i) => (
            <path
                key={i}
                d={`M25 ${30 + i * 10} H75`}
                className="hover-slide-right"
                style={{ transitionDelay: `${i * 50}ms` }}
            />
        ))}
    </svg>
);

export const ExteriorPaintingIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-sky" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 80 V45 L50 20 L80 45 V80 H20" />
        <path d="M50 40 L65 55" className="anim-pulse" />
        <rect x="80" y="30" width="10" height="20" rx="2" className="hover-rotate-swing" fill="currentColor" fillOpacity="0.2" />
        <path d="M85 50 V65" />
    </svg>
);

export const DefaultIcon = () => (
    <svg viewBox="0 0 100 100" className="service-icon icon-slate" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="20" y="20" width="60" height="60" rx="8" />
        <path d="M20 50 H80" />
        <path d="M50 20 V80" />
    </svg>
);

export function getServiceIcon(id: string) {
    const icons: Record<string, React.ReactNode> = {
        additions: <AdditionIcon />,
        basement: <BasementIcon />,
        bathroom: <BathroomIcon />,
        drywall: <DrywallIcon />,
        electrical: <ElectricalIcon />,
        exterior: <ExteriorPaintingIcon />,
        flooring: <FlooringIcon />,
        framing: <FramingIcon />,
        kitchen: <KitchenIcon />,
        interior: <PaintingIcon />,
        plumbing: <PlumbingIcon />,
        roofing: <RoofingIcon />,
        siding: <SidingIcon />,
    };

    return icons[id] || <DefaultIcon />;
}

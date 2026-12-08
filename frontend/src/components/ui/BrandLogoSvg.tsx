import type { SVGProps } from "react";

export function BrandLogoSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Warm Orange Architectural Roof with Chimney */}
      <path
        d="M12 42L60 12L86 28.2V18H96V34.5L108 42L101 51L60 25.5L19 51L12 42Z"
        fill="url(#roofGrad)"
      />
      {/* Hexagon HA Monogram Pillars in Deep Architectural Blue */}
      <path
        d="M24 53L36 45.5V95L24 87V53Z"
        fill="url(#blueGrad)"
      />
      <path
        d="M84 45.5L96 53V87L84 95V45.5Z"
        fill="url(#blueGrad)"
      />
      {/* Central A Arch & Crossbars */}
      <path
        d="M44 43L60 33L76 43V106L65 100V76H55V100L44 106V43ZM55 48V65H65V48L60 44.8L55 48Z"
        fill="url(#blueCenterGrad)"
      />
      <rect x="33" y="65" width="54" height="10" rx="1.5" fill="#0B4F9F" />
      <defs>
        <linearGradient id="roofGrad" x1="12" y1="12" x2="108" y2="51" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB923C" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id="blueGrad" x1="24" y1="45" x2="96" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1D70D6" />
          <stop offset="1" stopColor="#083B7A" />
        </linearGradient>
        <linearGradient id="blueCenterGrad" x1="60" y1="33" x2="60" y2="106" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#0A3A75" />
        </linearGradient>
      </defs>
    </svg>
  );
}

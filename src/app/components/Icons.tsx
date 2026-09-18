type IconProps = { className?: string };

const base = {
  viewBox: "0 0 16 16",
  width: "100%",
  height: "100%",
  focusable: "false" as const,
  "aria-hidden": true,
};

export function WebsiteIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="8" cy="8" r="5.9" />
      <ellipse cx="8" cy="8" rx="2.6" ry="5.9" />
      <path d="M2.4 6h11.2M2.4 10h11.2" strokeLinecap="round" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <mask id="mx-li">
        <rect x="0" y="0" width="16" height="16" fill="#fff" rx="2.2" />
        <circle cx="4.5" cy="4.9" r="1.35" fill="#000" />
        <rect x="3.2" y="6.9" width="2.6" height="5.9" fill="#000" />
        <rect x="6.8" y="6.9" width="2.5" height="5.9" fill="#000" />
        <path
          d="M9.3 9.6a2.35 2.35 0 0 1 3.5 2.05v1.15h-2.5v-2.4a1 1 0 0 0-1-1Z"
          fill="#000"
        />
      </mask>
      <rect x="0" y="0" width="16" height="16" rx="2.2" fill="currentColor" mask="url(#mx-li)" />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M11.83 2h2.05L9.41 7.08 14.67 14h-4.12L7.33 9.8 3.64 14H1.6l4.78-5.44L1.33 2h4.22l2.91 3.83L11.83 2Zm-.71 10.78h1.13L4.94 3.15H3.72l7.4 9.63Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="2.1" y="2.1" width="11.8" height="11.8" rx="3.6" />
      <circle cx="8" cy="8" r="3" />
      <circle cx="11.6" cy="4.4" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M4.5 11.5 11.5 4.5M5.6 4.5h5.9v5.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const socialIcon = {
  website: WebsiteIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  instagram: InstagramIcon,
};

export const socialLabel = {
  website: "Website",
  linkedin: "LinkedIn",
  x: "X",
  instagram: "Instagram",
};

import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    <path d="M12 2v10" />
    <path d="M22 9.27h-7.23" />
    <path d="M2 9.27h7.23" />
    <path d="M7 14.14l-2.12 2.12" />
    <path d="M17 14.14l2.12 2.12" />
  </svg>
);

export const AiIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 8V4H8" />
    <rect x="4" y="12" width="16" height="8" rx="2" />
    <path d="M12 12v0" />
    <path d="M16 6h2" />
    <path d="M20 4v4" />
    <path d="M4 16v-2" />
  </svg>
);

export const RecycleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1 .034-1.834L8.432 3.518a1.83 1.83 0 0 1 3.14 0l5.153 12.767a1.785 1.785 0 0 1 .034 1.834 1.83 1.83 0 0 1-1.57.881H17M10 12h4" />
    <path d="m14 19-2-4-2 4" />
    <path d="M10 12H7" />
    <path d="M14 12h3" />
    <path d="m7 19 2.5-6" />
    <path d="m17 19-2.5-6" />
  </svg>
);

export const CreativityIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    <path d="M12 22v-6" />
  </svg>
);

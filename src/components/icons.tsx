import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="M12 11.5a2.5 2.5 0 0 1-2.5-2.5V6.5a2.5 2.5 0 0 1 5 0v2.5a2.5 2.5 0 0 1-2.5 2.5z" />
      <path d="m10.5 11.5-1 4.5" />
      <path d="m13.5 11.5 1 4.5" />
    </svg>
  );
}

import type { SVGAttributes } from 'preact';

export default function Send(props: SVGAttributes<SVGSVGElement>) {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 12h14M13 6l6 6-6 6"
      />
    </svg>
  );
}

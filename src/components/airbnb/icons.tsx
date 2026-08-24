import type { SVGProps } from "react";

export function AirbnbLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" {...props}>
      <path
        fill="currentColor"
        d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.877 6.478-6.357 6.478-2.224 0-4.556-1.258-6.709-3.386l-.257-.26-.172-.179h-.011l-.176.18c-2.044 2.055-4.267 3.303-6.414 3.437l-.28.007-.267.001C5.377 31 2.5 28.584 2.5 24.522l.001-.363c.026-.978.256-1.882.999-3.626l.148-.359C4.62 17.9 8.828 9.081 10.79 5.257l.457-.887C12.516 1.981 13.96 1 16 1zm0 2c-1.239 0-2.053.539-2.987 2.21l-.523 1.008c-1.926 3.776-6.06 12.43-7.031 14.692l-.345.836c-.427 1.071-.573 1.655-.605 2.24l-.009.33v.206C4.5 27.395 6.411 29 8.857 29c1.773 0 3.87-1.194 5.876-3.446-2.363-2.976-3.877-6.106-3.877-8.554 0-2.94 2.243-5 5.144-5 2.9 0 5.144 2.06 5.144 5 0 2.448-1.514 5.578-3.877 8.554C19.273 27.806 21.37 29 23.143 29c2.446 0 4.357-1.605 4.357-4.478l-.001-.213c-.011-.62-.129-1.202-.554-2.276l-.31-.755c-.926-2.194-5.08-10.9-7.045-14.756l-.529-1.02C18.09 3.556 17.264 3 16 3zm0 12c-1.807 0-3.144 1.228-3.144 3 0 1.803 1.16 4.324 3.144 6.925C17.984 22.324 19.144 19.803 19.144 18c0-1.772-1.337-3-3.144-3z"
      />
    </svg>
  );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      aria-hidden="true"
      {...props}
    >
      <path d="M13 24a11 11 0 1 0 0-22 11 11 0 0 0 0 22zm8-3 9 9" strokeLinecap="round" />
    </svg>
  );
}

export function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      aria-hidden="true"
      {...props}
    >
      <circle cx="8" cy="8" r="7" />
      <path d="M1 8h14M8 1c2 2.2 3 4.6 3 7s-1 4.8-3 7c-2-2.2-3-4.6-3-7s1-4.8 3-7z" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
      {...props}
    >
      <path d="M2 4h12M2 8h12M2 12h12" strokeLinecap="round" />
    </svg>
  );
}

export function ShareIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3v13M12 3 7.5 7.5M12 3l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 12v7a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-7" strokeLinecap="round" />
    </svg>
  );
}

export function HeartIcon({
  filled = false,
  ...props
}: SVGProps<SVGSVGElement> & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 20.3 4.6 13a4.6 4.6 0 0 1 0-6.6 4.8 4.8 0 0 1 6.7 0l.7.7.7-.7a4.8 4.8 0 0 1 6.7 0 4.6 4.6 0 0 1 0 6.6L12 20.3z" />
    </svg>
  );
}

export function GridIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      {[1, 6.5, 12].map((y) =>
        [1, 6.5, 12].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={3} height={3} rx={0.6} />
        )),
      )}
    </svg>
  );
}

export function StarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...props}>
      <path d="m16 1 4.6 9.7 10.4 1.5-7.5 7.5 1.8 10.6L16 25.3 6.7 30.3l1.8-10.6L1 12.2l10.4-1.5z" />
    </svg>
  );
}

export function LaurelIcon({
  flip = false,
  ...props
}: SVGProps<SVGSVGElement> & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      {...props}
    >
      <path d="M18 39C7 34 3 24 5 13 6.5 6.5 11 2 16 1" strokeLinecap="round" />
      <path
        d="M16 6c-3 0-5 1.5-5.5 4.5M13 12c-2.6.6-4 2.4-4 5.4M12 19c-2.4 1-3.3 3-2.8 6M13.5 26c-2 1.5-2.4 3.7-1.2 6.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChevronLeft(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path d="M15 4 7 12l8 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path d="m9 4 8 8-8 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      {...props}
    >
      <path d="m5 5 14 14M19 5 5 19" strokeLinecap="round" />
    </svg>
  );
}

export function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
      <path d="M9.75 21v-6h4.5v6" />
    </svg>
  );
}

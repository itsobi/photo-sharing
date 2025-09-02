export function Logo() {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Vertical bar */}
      <rect x="15" y="15" width="12" height="70" rx="2" fill="black" />

      {/* Horizontal bar */}
      <rect x="30" y="40" width="55" height="12" rx="2" fill="black" />

      {/* Offset small square */}
      <rect x="65" y="65" width="20" height="20" rx="3" fill="black" />
    </svg>
  );
}

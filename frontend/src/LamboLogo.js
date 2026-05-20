export default function LamboLogo({size=40}) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <ellipse cx="32" cy="32" rx="32" ry="32" fill="#FFC300" />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontSize="32"
        fontWeight="bold"
        fill="#232323"
        fontFamily="Arial"
        letterSpacing="2"
      >
        L
      </text>
    </svg>
  );
}
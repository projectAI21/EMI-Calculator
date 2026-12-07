const R = 54;
const C = 2 * Math.PI * R;

/** Principal vs interest ring. The interest arc animates when values change. */
export default function Donut({ principal, interest }) {
  const total = principal + interest;
  const interestShare = total > 0 ? interest / total : 0;
  const interestLen = C * interestShare;

  return (
    <svg
      className="donut"
      viewBox="0 0 140 140"
      role="img"
      aria-label={`Interest is ${(interestShare * 100).toFixed(0)}% of the total payment`}
    >
      <circle className="donut__principal" cx="70" cy="70" r={R} />
      <circle
        className="donut__interest"
        cx="70"
        cy="70"
        r={R}
        strokeDasharray={`${interestLen} ${C}`}
      />
      <text x="70" y="66" textAnchor="middle" className="donut__big">
        {(interestShare * 100).toFixed(0)}%
      </text>
      <text x="70" y="84" textAnchor="middle" className="donut__small">
        is interest
      </text>
    </svg>
  );
}

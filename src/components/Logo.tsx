/** Pay Mex icon, vector recreation of the supplied brand mark. Uses currentColor. */
export function PayMexIcon({ className, title = "Pay Mex" }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="493 330 947 1270" role="img" aria-label={title}>
      <g fill="currentColor">
        <rect x="716" y="340" width="217" height="260" rx="95" />
        <rect x="993" y="340" width="217" height="260" rx="95" />
        <path d="M503 610Q503 503 610 503L1325 503Q1430 503 1430 615L1430 930L1218 930L1218 755Q1218 730 1180 715L768 715Q720 720 716 768L716 1180Q730 1215 750 1218L933 1218L933 1482A108 108 0 0 1 716 1482L716 1430L610 1430Q503 1430 503 1325Z" />
        <rect x="1000" y="1000" width="342" height="342" rx="28" />
      </g>
    </svg>
  );
}

/** "PAYMEX BTC" wordmark (icon + logotype). */
export function PayMexWordmark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1920 380" role="img" aria-label="PAYMEX BTC">
      <g fill="currentColor">
        <g transform="translate(100 66) scale(0.196)">
          <rect x="213" y="10" width="217" height="260" rx="95" />
          <rect x="490" y="10" width="217" height="260" rx="95" />
          <path d="M0 280Q0 173 107 173L822 173Q927 173 927 285L927 600L715 600L715 425Q715 400 677 385L265 385Q217 390 213 438L213 850Q227 885 247 888L430 888L430 1152A108 108 0 0 1 213 1152L213 1100L107 1100Q0 1100 0 995Z" />
          <rect x="497" y="670" width="342" height="342" rx="28" />
        </g>
        <text x="345" y="248" fontFamily="'Archivo Black','Arial Black','Helvetica Neue',Arial,sans-serif" fontWeight={900} fontSize={196} textLength={1515} lengthAdjust="spacingAndGlyphs">PAYMEX BTC</text>
      </g>
    </svg>
  );
}

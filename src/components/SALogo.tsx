import { SVGProps } from 'react';

interface SALogoProps extends SVGProps<SVGSVGElement> {
  variant?: 'compact' | 'full';
  showTagline?: boolean;
}

export default function SALogo({ variant = 'compact', showTagline = true, ...props }: SALogoProps) {
  // Rich Metallic Gradients
  const defs = (
    <defs>
      {/* Golden Metallic Gradients */}
      <linearGradient id="premium-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFBD3" />
        <stop offset="30%" stopColor="#F9D053" />
        <stop offset="70%" stopColor="#DFAD22" />
        <stop offset="100%" stopColor="#9E7611" />
      </linearGradient>
      {/* Silver Metallic Gradient for Left/Right of A */}
      <linearGradient id="premium-silver-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#D2D7DF" />
        <stop offset="100%" stopColor="#8A92A0" />
      </linearGradient>
      {/* Green Candlestick Fill */}
      <linearGradient id="vibrant-green-candle" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
    </defs>
  );

  if (variant === 'compact') {
    return (
      <svg
        viewBox="0 0 100 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-11 select-none"
        {...props}
      >
        {defs}
        {/* Compact Logo representing the custom SA Trading logo precisely */}
        {/* S shape (Gold) */}
        <path
          d="M 38 18 C 38 18, 26 18, 24 26 C 22 32, 34 35, 36 40 C 38 46, 22 52, 22 52"
          stroke="url(#premium-gold-grad)"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 22 52 L 34 52"
          stroke="url(#premium-gold-grad)"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* A letter Left Slant and stem (Silver) */}
        <path
          d="M 46 18 L 36 52 M 45 18 L 57 52"
          stroke="url(#premium-silver-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Rising Candlesticks */}
        <rect x="26" y="46" width="1.5" height="3" fill="url(#vibrant-green-candle)" />
        <rect x="30" y="42" width="1.5" height="5.5" fill="url(#vibrant-green-candle)" />
        <rect x="34" y="37" width="1.5" height="8" fill="url(#vibrant-green-candle)" />
        <rect x="38" y="31" width="1.5" height="11" fill="url(#vibrant-green-candle)" />

        {/* Dynamic Trendline Sweep Curve and arrow (Gold) */}
        <path
          d="M 23 54 C 30 54, 42 45, 62 26"
          stroke="url(#premium-gold-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Arrowtip */}
        <path
          d="M 57 28 L 63 25 L 61 31"
          stroke="url(#premium-gold-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Full master layout logo - matching the uploaded image of SA Trading
  return (
    <div className="flex flex-col items-center justify-center text-center p-6 bg-slate-950 rounded-2xl border border-slate-900 shadow-2xl max-w-sm mx-auto">
      <svg
        viewBox="0 0 220 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-56 h-36 select-none"
        {...props}
      >
        {defs}
        {/* S Shape - Gold, bold and elegant */}
        <path
          d="M 112 30 
             C 105 30, 75 30, 68 46 
             C 61 60, 115 62, 110 81 
             C 106 97, 65 92, 65 92"
          stroke="url(#premium-gold-grad)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 65 92 L 105 92"
          stroke="url(#premium-gold-grad)"
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />

        {/* A Shape - Silver, bold slant and right leg */}
        <path
          d="M 125 30 L 150 92"
          stroke="url(#premium-silver-grad)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 125 30 L 110 65"
          stroke="url(#premium-silver-grad)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Rising Candlesticks in a gorgeous sequence */}
        {/* Candle 1 */}
        <line x1="88" y1="87" x2="88" y2="92" stroke="#10B981" strokeWidth="1.5" />
        <rect x="86" y="89" width="4" height="4" fill="url(#vibrant-green-candle)" rx="0.5" />

        {/* Candle 2 */}
        <line x1="97" y1="80" x2="97" y2="90" stroke="#10B981" strokeWidth="1.5" />
        <rect x="95" y="83" width="4" height="6" fill="url(#vibrant-green-candle)" rx="0.5" />

        {/* Candle 3 */}
        <line x1="106" y1="72" x2="106" y2="86" stroke="#10B981" strokeWidth="1.5" />
        <rect x="104" y="76" width="4" height="8" fill="url(#vibrant-green-candle)" rx="0.5" />

        {/* Candle 4 */}
        <line x1="115" y1="63" x2="115" y2="82" stroke="#10B981" strokeWidth="1.5" />
        <rect x="113" y="68" width="4" height="11" fill="url(#vibrant-green-candle)" rx="0.5" />

        {/* Candle 5 */}
        <line x1="124" y1="54" x2="124" y2="76" stroke="#10B981" strokeWidth="1.5" />
        <rect x="122" y="60" width="4" height="13" fill="url(#vibrant-green-candle)" rx="0.5" />

        {/* Candle 6 */}
        <line x1="133" y1="46" x2="133" y2="68" stroke="#10B981" strokeWidth="1.5" />
        <rect x="131" y="52" width="4" height="14" fill="url(#vibrant-green-candle)" rx="0.5" />

        {/* Sweep Upward Arrow representing the gold curve and tip */}
        <path
          d="M 69 98 C 95 98, 130 90, 172 48"
          stroke="url(#premium-gold-grad)"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Arrow head */}
        <path
          d="M 162 51 L 176 45 L 171 59"
          stroke="url(#premium-gold-grad)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      {/* Brand representation below */}
      <div className="mt-2">
        <h2 className="text-xl font-extrabold tracking-widest text-[#F9D053] uppercase leading-none font-sans">
          SA TRADING
        </h2>
        {showTagline && (
          <div className="flex items-center justify-center gap-1.5 mt-2.5">
            <span className="h-[1px] w-4 bg-slate-800" />
            <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase font-mono">
              TRADE SMART, GROW TOGETHER
            </span>
            <span className="h-[1px] w-4 bg-slate-800" />
          </div>
        )}
      </div>
    </div>
  );
}

// Matching quadratic segments let the browser interpolate each letter into its logo outline.
// Coordinates follow the original mark on a 384 × 256 artboard.
const outlines = {
  M: {
    box: '78 72 100 122',
    from: 'M78 72 Q78 72 98 72 Q98 72 128 155 Q128 155 157 72 Q157 72 178 72 Q178 72 178 194 Q178 194 160 194 Q160 194 160 107 Q160 107 136 178 Q136 178 120 178 Q120 178 96 107 Q96 107 96 194 Q96 194 78 194 Q78 194 78 166 L78 92 Q78 82 78 72 Z',
    to: 'M80 72 Q93 72 109 72 Q120 72 127 83 Q144 106 166 138 Q177 153 177 165 Q178 177 167 194 Q160 184 156 178 Q133 144 102 98 Q101 97 102 104 Q102 111 102 120 Q102 149 102 164 Q102 184 115 193 Q98 193 78 193 Q96 183 96 164 L96 92 Q86 76 80 72 Z',
  },
  E: {
    box: '158 72 131 122',
    from: 'M158 72 Q158 72 289 72 Q289 72 289 89 Q289 89 185 89 Q185 89 185 96 Q185 96 185 123 Q185 123 271 123 Q271 123 271 140 Q271 140 185 140 Q185 140 185 169 Q185 169 185 177 Q185 177 289 177 Q289 177 289 194 Q289 194 158 194 Q158 194 158 180 Q158 180 158 128 Q158 128 158 119 Q158 119 158 112 Q158 112 158 72 Z',
    to: 'M211 72 Q244 72 288 72 Q288 88 288 112 Q278 76 230 74 Q218 74 218 91 Q218 104 218 131 Q248 132 261 112 Q261 133 261 152 Q251 133 218 133 Q218 150 218 164 Q218 192 241 191 Q266 191 283 158 Q283 177 283 193 Q247 193 214 193 Q190 192 190 165 Q190 139 190 90 Q177 105 161 126 Q159 128 157 124 Q177 100 197 78 Z',
  },
};

export function IntroInitial({ letter }: { letter: 'M' | 'E' }) {
  const { box, from, to } = outlines[letter];
  return <span className="intro-initial">{letter}<svg viewBox={box} preserveAspectRatio="none" aria-hidden="true">
    <path fill="currentColor" d={from}>
      <animate attributeName="d" from={from} to={to} begin="indefinite" dur="0.82s" fill="freeze"
        calcMode="spline" keyTimes="0;1" keySplines=".42 0 .18 1" />
    </path>
  </svg></span>;
}

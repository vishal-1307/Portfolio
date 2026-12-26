const letters = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
const step = 360 / letters.length;

// A typeset plate for Kryptonite. The two rings move independently of the keyhole.
export function LetterWheel() {
  return (
    <svg className="wheel" viewBox="-248 -213 496 426" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth=".9">
      <defs>
        <g id="ticks">
          <path d="M0 -194v9" strokeWidth="1.5" />
          {[1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={i === 3 ? "M0 -194v6" : "M0 -194v3.5"}
              transform={`rotate(${i * step / 6})`} />
          ))}
        </g>
        <g id="registration">
          <path d="M-6 0h12M0 -6v12" />
          <circle r="2.2" />
        </g>
        <path id="petal" d="M0 -108C42 -80 22 -52 0 -36C-22 -52 -42 -80 0 -108Z" />
      </defs>
      <g strokeOpacity=".48">
        <path d="M-243 0H243M0 -212V212M-184 -184L184 184M184 -184L-184 184" strokeDasharray="3 5"/>
        <circle r="205" strokeDasharray="1 4"/>
        {[-1, 1].map((x) => [-1, 1].map((y) => (
          <use key={`${x},${y}`} href="#registration" x={x * 229} y={y * 191}/>
        )))}
      </g>
      <circle r="197" fill="var(--canvas)" strokeWidth="1.7" />
      <circle r="182" />
      <circle r="148" />
      <g className="outer-type">
        {letters.map((letter, i) => (
          <g key={letter} transform={`rotate(${i * step})`}>
            <use href="#ticks" />
            <path d="M0 -182v34" transform={`rotate(${step / 2})`} strokeOpacity=".5"/>
            <text y="-156.8">{letter}</text>
          </g>
        ))}
      </g>
      <circle r="144" fill="currentColor" />
      <circle r="117" stroke="var(--canvas)" strokeOpacity=".75" />
      <circle r="112" fill="var(--canvas)" />
      <g className="inner-type">
        {letters.map((letter, i) => (
          <g key={letter} transform={`rotate(${(i - 6) * step})`}>
            <text y="-124.5">{letter}</text>
            <circle cx="0" cy="-130" r="1.25" fill="var(--canvas)" stroke="none"
              transform={`rotate(${step / 2})`}/>
          </g>
        ))}
      </g>
      <g className="engraving" strokeWidth=".8">
        {Array.from({ length: 48 }, (_, i) => (
          <use key={i} href="#petal" transform={`rotate(${i * 7.5})`}/>
        ))}
      </g>
      <circle r="44" strokeWidth="2" fill="var(--canvas)"/>
      <circle r="39" fill="currentColor"/>
      <path d="M-5 -1a11 11 0 1 1 10 0L10 19H-10Z" fill="var(--canvas)" stroke="none"/>
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M0 -192l-6 -16H6Z" fill="currentColor" transform={`rotate(${a})`} />
      ))}
    </svg>
  );
}

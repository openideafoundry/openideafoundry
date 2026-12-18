export function FoundryMark() {
  return (
    <svg className="foundry-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="m20 5 13 7.5v15L20 35 7 27.5v-15L20 5Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="m7 12.5 13 7.7 13-7.7M20 20.2V35M13.5 8.8l13 7.5v7.5l-13 7.4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M20 1v4M20 35v4M1 20h4M35 20h4" stroke="currentColor" strokeOpacity=".5" />
    </svg>
  );
}

export function FoundryDrawing() {
  return (
    <div>
      <div className="technical-drawing" aria-hidden="true">
        <div className="drawing-topline"><span>OIF / Conceptual study</span><span>Fig. 01</span></div>
        <svg className="drawing-figure" viewBox="0 0 520 450" fill="none">
          <g className="drawing-construction">
            <path d="M260 30v396M65 122l390 225M65 347l390-225" />
            <path d="M130 160v178M390 160v178M260 247v166" />
            <path d="m84 332 176 102 176-102M103 320v24M417 320v24" />
            <ellipse cx="260" cy="319" rx="172" ry="98" />
          </g>
          <g className="drawing-outline">
            <path d="m130 310 130-75 130 75-130 75-130-75Z" fill="#95cce508" />
            <path d="M130 310v28l130 75 130-75v-28M260 385v28" />
            <path d="m195 310 65-37 65 37-65 38-65-38Z" />
            <path d="m148 310 112 65 112-65M260 253v20" strokeOpacity=".4" />
            <path d="M195 310v12l65 38 65-38v-12M260 348v12" strokeOpacity=".5" />
          </g>
          <g className="drawing-highlight">
            <path d="m130 160 130-75 130 75-130 75-130-75Z" fill="#f1ac7208" />
            <path d="M130 160v12l130 75 130-75v-12M260 235v12" />
            <path d="m200 160 60-35 60 35-60 35-60-35Z" />
            <path d="M200 160v8m120-8v8" />
          </g>
          <g className="drawing-leader">
            <path d="m350 137 46-57h76M365 296l44-51h63M361 355l48 48h63" />
            <circle cx="350" cy="137" r="3" fill="#f1ac72" stroke="none" />
            <circle cx="365" cy="296" r="3" fill="#95cce5" stroke="none" />
            <circle cx="361" cy="355" r="3" fill="#95cce5" stroke="none" />
            <path d="M31 31h16M39 23v16M473 419h16M481 411v16" />
            <path d="M42 389v-34m0 34 28 16m-28-16-23 13" />
          </g>
          <g className="drawing-label">
            <text x="398" y="70">01 / IDEA</text>
            <text x="402" y="235">02 / EXPLORE</text>
            <text x="412" y="393">03 / BUILD</text>
            <text x="38" y="347">Z</text>
            <text x="75" y="413">X</text>
            <text x="8" y="413">Y</text>
            <text x="28" y="74" transform="rotate(90 28 74)">OPEN POSSIBILITIES</text>
          </g>
        </svg>
        <div className="drawing-footer"><span>Idea → Exploration → Build</span><span>Open by design</span></div>
      </div>
      <p className="drawing-caption">A starting point. What happens next is up to you.</p>
    </div>
  );
}

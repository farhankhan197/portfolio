"use client";

import { useState } from "react";
const stars = Array.from({length: 29*13}, (_,i) => {
  const x = (i%29-14)*12, y = (Math.floor(i/29)-6)*12;
  const falloff = Math.max(0,1-(x*x+y*y)/(4*36*36));
  return {x,y,weight:falloff*falloff};
});

export default function Lens() {
  const [strength,setStrength] = useState(16);
  return <figure>
    <svg viewBox="-180 -82 360 164" aria-label="Stars around a planet" role="img">
      {stars.map(({x,y,weight},i) => {
        const scale = 1 + strength/100 * weight;
        return <circle key={i} cx={x*scale} cy={y*scale} r=".85" fill="currentColor"/>;
      })}
      <circle r="36" fill="var(--background)" stroke="currentColor" strokeWidth=".6"/>
      <circle r="72" fill="none" stroke="currentColor" strokeDasharray="1 3" opacity=".45"/>
      <text y="4" fontSize="10" textAnchor="middle" fill="currentColor">{strength}%</text>
    </svg>
    <label>Lens strength <input type="range" min="0" max="100" value={strength}
      onChange={event => setStrength(Number(event.target.value))}/></label>
    <button onClick={() => setStrength(16)}>Reset</button>
  </figure>;
}

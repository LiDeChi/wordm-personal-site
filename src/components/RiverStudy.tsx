import { useState } from "react";
import type { Lang } from "../i18n/lang";

export function RiverStudy({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const [speed, setSpeed] = useState(2);
  // One hour. The boat heads upstream at 3 km/h relative to the water.
  const boat = 240 + (speed - 3) * 40;
  const seed = 240 + speed * 40;
  return (
    <section className="cp-river">
      <p>{zh
        ? "设想生生培养了两位作者。一位跟船走，一位追踪每一粒落水的种子。它们约好，从同一个渡口出发，各拍一小时。"
        : "Imagine two authors raised by ShengSheng. One follows a boat. The other tracks every seed that falls in the river. They start at the same ferry landing and film for one hour."}</p>
      <svg viewBox="0 0 480 174" aria-hidden="true" fill="currentColor">
        <path opacity=".08" d="M0 63Q58 7 99 36T181 43Q234 -17 306 38T410 32L480 9V76H0Z"/>
        <path opacity=".15" d="M0 31Q66 77 104 54T211 62Q260 93 337 49T480 57V76H0Z"/>
        {Array.from({length: 61}, (_, i) => (
          <path key={i} opacity={.18 + (i % 5) * .12}
            transform={`translate(${i*8} 75) scale(1 ${.45 + Math.sin(i*8)**2 * (1 + Math.cos(i/6))})`}
            d="M-5 0L-2 -5H-4L-1 -10H-3L0 -16L4 -6H2L6 0Z"/>
        ))}
        <path d="M0 76H480M240 76V151" stroke="currentColor" strokeDasharray="2 4" opacity=".4"/>
        <g className="cp-current" style={{animationDuration: `${12/speed}s`}} stroke="currentColor" fill="none">
          {Array.from({length: 12}, (_, i) => (
            <path key={i} d={`M${-100+(i*37)%60} ${82+i*6}q14 -3 30 0t30 0`.concat("t30 0".repeat(17))}
              strokeDasharray={`${6+i} ${54-i}`} opacity=".25"/>
          ))}
        </g>
        <g style={{transform: `translateX(${boat}px)`}}>
          <path d="M-21 101q16 4 41 0l-6 6h-28ZM-2 99V79l-13 20Z"/>
          <path d="M1 88l10 11H1Z" opacity=".6"/>
        </g>
        <g fill="var(--accent)" style={{transform: `translateX(${seed}px)`}}>
          <circle cy="134" r="4"/>
          <path d="M0 134Q0 122 15 123Q10 132 0 134"/>
          <ellipse cy="138" rx="13" ry="2" fill="none" stroke="currentColor" opacity=".4"/>
        </g>
        <text x="240" y="169" fontSize="13" textAnchor="middle">{zh ? "渡口" : "Landing"}</text>
      </svg>
      <label>
        {zh ? "调节水流" : "Current"}
        <input type="range" min="1" max="5" step="1" value={speed}
          onChange={e => setSpeed(e.currentTarget.valueAsNumber)} />
        {speed} km/h
      </label>
      <p aria-live="polite">{zh
        ? `船头朝向上游，船在静水中的速度是每小时 3 公里。一小时后，${speed === 3 ? "船还在渡口" : speed < 3 ? `船到了上游 ${3-speed} 公里处` : `船反而退到了下游 ${speed-3} 公里处`}，种子已漂到下游 ${speed} 公里处。`
        : `The boat heads upstream at 3 km/h through the water. After an hour it’s ${speed === 3 ? "still at the landing" : speed < 3 ? `${3-speed} km upstream` : `${speed-3} km downstream`}. The seed has drifted ${speed} km downstream.`}</p>
      <p>{zh
        ? "水流越快，船离种子就越远吗？试试每小时 3 公里。岸上的人看船停在原地，可从种子回望，船已经远去三公里。"
        : "Does a faster current pull them farther apart? Try 3 km/h. From the bank, the boat hasn’t gone anywhere. Looking back from the seed, it has sailed three kilometres away."}</p>
      <p>{zh
        ? "我想看的，是第二位作者拍的续集。它愿意等上百年，等那粒种子长成一片林，再把镜头交给林子里第一条下水的船。"
        : "I want to see the second author’s sequel. It might wait a century for that seed to become a forest, then hand the camera to the first boat made from its trees."}</p>
    </section>
  );
}

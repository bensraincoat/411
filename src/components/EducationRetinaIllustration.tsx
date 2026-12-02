import { useId } from "react";
import type { Grade } from "../api/types";

const visualFocus: Record<Grade, string> = {
  0: "A retinal vessel pattern without illustrated signs of DR.",
  1: "A few enlarged red dots represent microaneurysms.",
  2: "Red dots and darker patches represent retinal vessel damage and bleeding.",
  3: "Widespread red marks represent more extensive retinal bleeding.",
  4: "A cluster of thin, irregular vessels represents abnormal new vessel growth.",
};

const earlyDots = [[104, 53], [83, 114], [148, 141]];
const extraDots = [[66, 76], [113, 129], [141, 65], [89, 39], [166, 113], [53, 107]];
const widespreadDots = [
  [45, 55], [70, 43], [115, 38], [150, 31], [180, 64], [189, 104],
  [173, 152], [141, 161], [104, 164], [64, 154], [42, 126], [35, 90],
  [73, 91], [120, 73], [97, 148], [130, 108],
];

/** Original, simplified fundus diagram. Not a photograph or clinical grading reference. */
export function EducationRetinaIllustration({ grade }: { grade: Grade }) {
  const id = useId();
  const clipId = id + "-retina-clip";
  const titleId = id + "-retina-title";
  const descId = id + "-retina-description";
  const dots = grade === 0 ? [] : grade === 1 ? earlyDots :
    grade === 2 ? [...earlyDots, ...extraDots] :
      [...earlyDots, ...extraDots, ...widespreadDots];

  return (
    <figure className="education-retina-figure">
      <span className="education-retina-kicker">Grade {grade} · Illustrated retina</span>
      <svg
        viewBox="0 0 230 204"
        role="img"
        aria-labelledby={titleId + " " + descId}
        className="education-retina-svg"
      >
        <title id={titleId}>{`Schematic retina for Grade ${grade}`}</title>
        <desc id={descId}>{`${visualFocus[grade]} Features are exaggerated for illustration and cannot be used for diagnosis.`}</desc>
        <defs>
          <clipPath id={clipId}><circle cx="115" cy="102" r="92" /></clipPath>
        </defs>
        <circle cx="115" cy="102" r="95" fill="#4d352f" />
        <g clipPath={`url(#${clipId})`}>
          <circle cx="115" cy="102" r="92" fill="#c97c53" />
          <circle cx="115" cy="102" r="83" fill="#e5a06a" opacity=".38" />
          <circle cx="80" cy="103" r="17" fill="#9f503d" opacity=".42" />
          <circle cx="80" cy="103" r="5.5" fill="#7c3e36" opacity=".62" />

          {/* Optic disc and the simplified branches of the retinal vessels. */}
          <ellipse cx="152" cy="101" rx="17" ry="21" fill="#fbe1a2" stroke="#b77846" strokeWidth="1.2" />
          <ellipse cx="155" cy="101" rx="6" ry="11" fill="#fff0bf" opacity=".8" />
          <g fill="none" stroke="#813e38" strokeLinecap="round" strokeLinejoin="round">
            <path d="M152 101 C145 80 126 67 108 58 S85 34 65 29" strokeWidth="4" />
            <path d="M152 101 C141 125 119 141 104 151 S72 177 63 176" strokeWidth="4" />
            <path d="M153 99 C164 80 181 67 192 60" strokeWidth="3.2" />
            <path d="M153 103 C165 119 183 135 192 141" strokeWidth="3.2" />
            <path d="M129 73 C113 75 96 71 80 62 S58 43 45 53" strokeWidth="2.4" />
            <path d="M108 58 C104 43 109 30 122 16" strokeWidth="2.2" />
            <path d="M97 67 C85 82 62 83 33 75" strokeWidth="1.7" />
            <path d="M126 139 C110 131 96 134 82 143 S53 155 44 151" strokeWidth="2.4" />
            <path d="M104 151 C112 165 118 179 113 188" strokeWidth="2.1" />
            <path d="M79 146 C68 133 57 126 32 120" strokeWidth="1.7" />
            <path d="M174 76 C176 57 184 39 178 43 M175 126 C176 145 186 163 181 159" strokeWidth="1.7" />
            <path d="M76 59 Q58 57 47 64 M79 143 Q65 149 60 166 M116 64 Q122 49 137 40" strokeWidth="1.3" />
          </g>

          {/* Each grade shows a simplified example of characteristic changes. */}
          {dots.map(([x,y], i) => (
            <circle key={i} cx={x} cy={y} r={grade === 1 ? 3.1 : 2.6} fill="#9e262e" stroke="#6f2529" strokeWidth=".6" />
          ))}
          {grade >= 2 && (
            <g fill="#862e32" opacity=".9">
              <ellipse cx="65" cy="119" rx="5" ry="8" transform="rotate(-22 65 119)" />
              <ellipse cx="131" cy="51" rx="6" ry="3.7" transform="rotate(18 131 51)" />
              <ellipse cx="108" cy="114" rx="4.5" ry="5.8" />
            </g>
          )}
          {grade >= 3 && (
            <g fill="#75272d" opacity=".88">
              <ellipse cx="60" cy="58" rx="7" ry="5" />
              <ellipse cx="172" cy="47" rx="7" ry="4.5" transform="rotate(24 172 47)" />
              <ellipse cx="180" cy="145" rx="6" ry="8" transform="rotate(-25 180 145)" />
              <ellipse cx="62" cy="164" rx="8" ry="5.2" />
              <ellipse cx="42" cy="92" rx="4.5" ry="7" />
              <ellipse cx="145" cy="153" rx="6.5" ry="5" />
            </g>
          )}
          {grade === 4 && (
            <g fill="none" stroke="#7c1c35" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M150 101 C135 89 112 96 118 78 S138 81 130 89 S110 85 114 100 S132 100 126 112 S112 121 104 114" />
              <path d="M149 101 C171 83 172 104 186 94 S175 79 168 88 S192 112 176 116 S160 105 169 124" />
              <path d="M139 94 Q133 78 145 74 T150 89 M126 111 Q139 117 131 129 T117 130 M173 105 Q189 106 193 120 T179 131" />
              <path d="M118 78 Q103 74 103 89 T114 100 M169 124 Q181 132 174 142 T162 140" />
              <ellipse cx="117" cy="90" rx="6" ry="4" transform="rotate(-32 117 90)" />
              <ellipse cx="179" cy="105" rx="5" ry="3" transform="rotate(19 179 105)" />
            </g>
          )}
        </g>
        <circle cx="115" cy="102" r="92" fill="none" stroke="#633b32" strokeWidth="2" />
      </svg>
      <figcaption>
        <strong>What to notice</strong>
        <span>{visualFocus[grade]}</span>
      </figcaption>
    </figure>
  );
}

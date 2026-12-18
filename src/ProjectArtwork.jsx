import copy from './content.json'

export default function ProjectArtwork({ type }) {
  if (type === 'nuclear-fusion') return <div className="project-art progress-art" aria-hidden="true">
    <span className="progress-coordinate">{copy.projectSection.work_in_progress}</span>
    <svg viewBox="0 0 800 380" fill="none"><path d="M400 42 429 145 523 95 467 190 570 219 467 247 523 342 429 292 400 395 371 292 277 342 333 247 230 219 333 190 277 95 371 145Z" transform="translate(0 -28)" stroke="currentColor" strokeWidth="1.5" /><circle cx="400" cy="190" r="125" stroke="currentColor" strokeDasharray="2 8" /><path d="M382 190h36m-18-18v36" stroke="currentColor" /></svg>
    <span className="progress-note">{copy.projectSection.still_working}<br /><i>{copy.projectSection.on_this_bit}</i></span>
  </div>

  if (type === 'neurodivergent-model') return <div className="project-art learning-art" aria-hidden="true">
    <svg viewBox="0 0 800 380" fill="none">
      <g className="learning-orbits" stroke="currentColor" opacity=".22">
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx="400" cy="190" rx={100 + i * 12} ry={40 + i * 9} transform={`rotate(${i * 13} 400 190)`} />)}
      </g>
      <g stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6"><path d="M400 175 170 85M400 190 640 95M400 210 585 308M400 210 185 308" /></g>
      <circle cx="400" cy="190" r="59" fill="#1b09b7" />
      <g className="art-label" textAnchor="middle"><text x="400" y="187" fill="white">{copy.projectSection.the}</text><text x="400" y="203" fill="white">{copy.projectSection.learner}</text></g>
      {[{ x: 100, y: 60 }, { x: 562, y: 62 }, { x: 505, y: 275 }, { x: 105, y: 275 }].map((node, index) => <g key={index}>
        <rect x={node.x} y={node.y} width="150" height="60" fill="#fbfaff" stroke="currentColor" strokeWidth=".7" />
        <text x={node.x + 12} y={node.y + 19} className="art-label">{copy.projectSection.learningNodes[index].label}</text><text x={node.x + 12} y={node.y + 43} className="art-node-title">{copy.projectSection.learningNodes[index].title}</text>
      </g>)}
      <text x="30" y="357" className="art-label">{copy.projectSection.schematic_personalized_learning_aids}</text>
      <path d="M745 330v30m-15-15h30" stroke="currentColor" />
    </svg>
  </div>

  return <div className="project-art inferno-art" aria-hidden="true">
    <svg viewBox="0 0 800 380" fill="none">
      <g stroke="currentColor" strokeWidth=".7" opacity=".32">
        {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M-50 ${90 + i * 14} C100 ${-10 + i * 10} 150 ${330 - i * 5} 340 ${220 + i * 11} S580 ${5 + i * 13} 850 ${85 + i * 14}`} />)}
      </g>
      <path d="M190 95C320 60 500 30 550 125S375 230 390 275 615 350 650 250" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 7" />
      <g transform="translate(190 95)" stroke="currentColor" strokeWidth="1.8" fill="#eeebff"><circle r="28" /><path d="m-11-15 23 30m-6-28-23 17m25-4-23 17M-19-22l13-8 7 11-13 8ZM4 17l13-8 7 11-13 8Z" /></g>
      <g transform="translate(550 125)" stroke="currentColor" strokeWidth="1.8" fill="#eeebff"><circle r="32" /><path d="M-16-16 16 16M16-16-16 16" /><rect x="-7" y="-8" width="14" height="16" rx="2" />{[-1, 1].flatMap(x => [-1, 1].map(y => <ellipse key={`${x}${y}`} cx={x * 18} cy={y * 18} rx="10" ry="4" />))}</g>
      <g transform="translate(390 275)" stroke="currentColor" strokeWidth="1.8" fill="#eeebff"><circle r="29" /><rect x="-15" y="-10" width="30" height="20" rx="3" /><path d="M-10-15h20m-20 30h20M0-10v-10l13-7" /><circle cx="-10" cy="11" r="4" /><circle cx="10" cy="11" r="4" /></g>
      <g className="art-label"><text x="50" y="45">{copy.projectSection.field_study_autonomous_response}</text><text x="140" y="147">{copy.projectSection['01_predict']}</text><text x="508" y="182">{copy.projectSection['02_survey']}</text><text x="344" y="326">{copy.projectSection['03_respond']}</text><text x="30" y="357">{copy.projectSection.satellite_air_ground}</text></g>
      <g stroke="currentColor" strokeWidth="1"><circle cx="650" cy="250" r="47" /><circle cx="650" cy="250" r="37" strokeDasharray="2 6" /><path d="M650 233c-20 22-10 35 0 35s21-12 4-25c2 13-10 12-4-10Z" fill="currentColor" /><path d="M650 193v-12m0 138v-12m57-57h12m-138 0h12" /></g>
    </svg>
  </div>
}

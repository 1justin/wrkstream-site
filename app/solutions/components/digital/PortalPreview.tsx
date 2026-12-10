import d from '../../digital.module.css';

// Illustrative preview of the future WRKSTREAM client portal. Every number
// here is fictional and labeled as such; nothing is connected to real data.

const WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'];
const CLICKS = [212, 228, 219, 241, 256, 249, 271, 288, 279, 302, 318, 336];

function Chart() {
  const w = 560, h = 150, pad = 6;
  const min = 180, max = 360;
  const x = (i: number) => pad + (i * (w - pad * 2)) / (CLICKS.length - 1);
  const y = (v: number) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
  const line = CLICKS.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const area = `${x(0)},${h} ${line} ${x(CLICKS.length - 1)},${h}`;
  return (
    <figure className={d.pChart}>
      <figcaption><b>Search clicks, last 12 weeks</b><span>Google + Bing · illustrative</span></figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Illustrative line chart: search clicks rise from 212 to 336 per week over 12 weeks">
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className={d.pGrid} />)}
        <polygon points={area} className={d.pArea} />
        <polyline points={line} className={d.pLine} />
        {CLICKS.map((v, i) => (
          <g key={WEEKS[i]} className={d.pPoint}>
            <rect x={x(i) - 18} y="0" width="36" height={h} fill="transparent" />
            <circle cx={x(i)} cy={y(v)} r="4" />
            <title>{`${WEEKS[i]}: ${v} clicks (illustrative)`}</title>
          </g>
        ))}
      </svg>
      <table className={d.srOnlyLabel}>
        <caption>Illustrative weekly search clicks</caption>
        <tbody>{CLICKS.map((v, i) => <tr key={WEEKS[i]}><th scope="row">{WEEKS[i]}</th><td>{v}</td></tr>)}</tbody>
      </table>
    </figure>
  );
}

export default function PortalPreview() {
  return (
    <figure className={d.portal} aria-label="Illustrative preview of the WRKSTREAM client portal with fictional data">
      <div className={d.pTop}>
        <span className={d.pBrand}><b>WRK</b>STREAM <i>Client portal</i></span>
        <span className={d.pBiz}>Example Business Co.</span>
        <span className={d.pFlag}>Illustrative data</span>
      </div>
      <div className={d.pBody}>
        <nav className={d.pSide} aria-hidden="true">
          {['Overview', 'Search', 'Leads', 'Site health', 'Content', 'Requests', 'Meetings'].map((t, i) => <span key={t} className={i === 0 ? d.pSideOn : undefined}>{t}</span>)}
        </nav>
        <div className={d.pMain}>
          <div className={d.pHello}><b>Since your last review</b><span>Monthly summary · fictional example</span></div>
          <div className={d.pKpis}>
            <div><span>Website visits</span><b>2,184</b><small className={d.up}>▲ 12% vs last month</small></div>
            <div><span>Search clicks</span><b>336</b><small className={d.up}>▲ 6% vs last week</small></div>
            <div><span>Inquiries</span><b>31</b><small>Where tracking is set up</small></div>
            <div><span>Site health</span><b>2 issues</b><small className={d.warn}>⚠ 1 slow page</small></div>
          </div>
          <Chart />
          <div className={d.pCols}>
            <div>
              <h4>Keyword visibility</h4>
              <table className={d.pTable}>
                <thead><tr><th scope="col">Search term</th><th scope="col">Position</th><th scope="col">Change</th></tr></thead>
                <tbody>
                  <tr><td>example service near me</td><td>6</td><td className={d.up}>▲ 3</td></tr>
                  <tr><td>example business reviews</td><td>4</td><td>–</td></tr>
                  <tr><td>example service pricing</td><td>14</td><td className={d.down}>▼ 2</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <h4>What to pay attention to</h4>
              <ul className={d.pRecs}>
                <li><span className={d.tagObs}>Observation</span>Your pricing page gets search traffic but few clicks to book.</li>
                <li><span className={d.tagHyp}>Hypothesis</span>A clearer call to action there may lift inquiries. Worth testing.</li>
                <li className={d.pActions} aria-hidden="true"><span>Investigate</span><span>Discuss</span><span className={d.pAsk}>Ask WRKSTREAM</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

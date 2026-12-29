const metrics = [
  ["Throughput", "18", "tasks completed / week"],
  ["Cycle time", "4.2d", "median lead time"],
  ["Work in progress", "12", "active tasks"],
  ["Overdue", "3", "unfinished past due"],
];

export default function AnalyticsPage() {
  return (
    <main className="product-page">
      <header><a className="landing-brand" href="/"><span>F</span><b>FlowDesk</b></a><a href="/app">Board</a></header>
      <section>
        <p className="kicker">ANALYTICS</p><h1>Product Sprint</h1>
        <div className="metric-grid">{metrics.map(([name,value,detail]) => <article key={name}><small>{name}</small><strong>{value}</strong><p>{detail}</p></article>)}</div>
        <div className="chart-card"><div className="chart-bars">{[42,58,46,76,64,88,72,96].map((h,i)=><i key={i} style={{height:`${h}%`}} />)}</div><b>Cumulative flow · 8 weeks</b></div>
      </section>
    </main>
  );
}

export default function ReplayPage() {
  return (
    <main className="product-page">
      <header><a className="landing-brand" href="/"><span>F</span><b>FlowDesk</b></a><a href="/app">Board</a></header>
      <section>
        <p className="kicker">BOARD REPLAY</p><h1>Monday, 14:12</h1>
        <div className="replay-stage"><div className="replay-board">{["Backlog","In progress","Done"].map(name => <section key={name}><h3>{name}</h3><i /><i /></section>)}</div></div>
        <div className="replay-controls"><button>▶</button><input type="range" min="0" max="100" defaultValue="72" /><span>Seq 184 / 255</span></div>
      </section>
    </main>
  );
}

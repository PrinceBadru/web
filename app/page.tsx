"use client";

import { ThemeToggle } from "@/components/theme-toggle";

export default function LandingPage() {
  return (
    <main className="landing">
      <nav className="landing-nav" aria-label="Primary">
        <a className="landing-brand" href="/"><span>F</span><b>FlowDesk</b></a>
        <div className="landing-links"><a href="#product">Product</a><a href="#method">Method</a><a href="#demo">Demo Lab</a></div>
        <ThemeToggle compact />
        <a className="nav-demo" href="/app">Open app</a>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><i /> Distributed work, finally in sequence</div>
          <h1>The board that knows what changed <em>while you were away.</em></h1>
          <p>FlowDesk turns every move, decision and handoff into an ordered event—so your team can catch up calmly and never lose an edit.</p>
          <div className="hero-actions"><a className="hero-primary" href="/app">Try the demo <span>→</span></a><a className="hero-secondary" href="#method">See how it works</a></div>
          <div className="hero-proof"><div className="proof-avatars"><i>SL</i><i>JR</i><i>AM</i></div><span><b>Built for distributed teams</b><small>London · Lagos · Tokyo</small></span></div>
        </div>

        <div className="hero-stage" id="product" aria-label="FlowDesk board preview">
          <div className="stage-glow" />
          <div className="board-model">
            <div className="model-top"><div className="model-dots"><i /><i /><i /></div><span>Product Sprint</span><b><i /> Live · 5 here</b></div>
            <div className="model-columns">
              {["Backlog", "In progress", "Done"].map((name, column) => (
                <div className="model-column" key={name}>
                  <h3>{name}<span>{column === 0 ? 4 : column === 1 ? 3 : 8}</span></h3>
                  {[0,1,2].slice(0, column === 2 ? 2 : 3).map((card) => (
                    <div className="model-card" key={card}>
                      <small>FD-{41-card}</small>
                      <strong>{["Scope handoff", "Realtime sync", "Review permissions"][card]}</strong>
                      <div><i /><span /><b /></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="float-card catchup"><i>↗</i><span><b>3 changes since 9:12</b><small>Catch Me Up is ready</small></span></div>
          <div className="float-card presence"><div><i>SL</i><i>JR</i><i>AM</i></div><span>3 teammates editing</span></div>
        </div>
      </section>

      <section className="method-strip" id="method">
        <div><b>01</b><span>Every change becomes an event</span></div>
        <div><b>02</b><span>Reconnect exactly where you left off</span></div>
        <div><b>03</b><span>Catch up without rereading everything</span></div>
      </section>
    </main>
  );
}

import Link from "next/link";

export default function WorkspaceHome() {
  return (
    <main className="workspace-home">
      <header><a className="landing-brand" href="/"><span>F</span><b>FlowDesk</b></a><Link href="/app">Open board</Link></header>
      <section><p>MONDAY, 28 DECEMBER</p><h1>Good morning, Alex.</h1><div className="workspace-grid">
        <Link href="/app" className="workspace-feature"><small>MY TASKS</small><strong>4 tasks need you</strong><span>View tasks →</span></Link>
        <div className="workspace-feature"><small>CATCH ME UP</small><strong>7 changes while you were away</strong><span>Review catch-up →</span></div>
        <Link href="/app" className="workspace-feature"><small>PRODUCT SPRINT</small><strong>Project board</strong><span>Open project →</span></Link>
      </div></section>
    </main>
  );
}

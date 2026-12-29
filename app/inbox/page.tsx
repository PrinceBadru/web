const items = [
  ["assignment", "Sofia assigned you FD-38", "2m"],
  ["mention", "Mina mentioned you in “Realtime sync”", "18m"],
  ["blocked", "FD-42 was marked blocked", "1h"],
];

export default function InboxPage() {
  return (
    <main className="product-page">
      <header><a className="landing-brand" href="/"><span>F</span><b>FlowDesk</b></a><a href="/app">Board</a></header>
      <section>
        <p className="kicker">INBOX</p><h1>What needs you</h1>
        <div className="inbox-list">{items.map(([kind,title,time]) => <article key={title}><i>{kind[0].toUpperCase()}</i><div><strong>{title}</strong><small>{kind} · {time}</small></div><button>Mark read</button></article>)}</div>
      </section>
    </main>
  );
}

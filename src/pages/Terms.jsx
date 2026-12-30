// Terms.jsx — demo terms, privacy and community guidelines.
export default function Terms(){
  return (<main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
    <h1 className="text-4xl font-extrabold">Terms, Privacy & Guidelines</h1>
    <p className="chip mt-3">Please read carefully</p>
    {[['Terms of Use','By using CreatorHub, you agree to communicate professionally, respect intellectual property and honour agreed deliverables, timelines and payments.'],
      ['Privacy','We use your information only to operate your account, manage collaborations and improve our services. We do not sell your personal data.'],
      ['Community Guidelines','Keep content original and brand-safe. Respect copyright, disclose sponsored content, and communicate professionally with clear deliverables and timelines.']]
      .map(([t,d])=>(<section key={t} className="card mt-6 p-7"><h2 className="text-xl font-bold">{t}</h2>
        <p className="mt-2 leading-relaxed text-gray-600">{d}</p></section>))}
  </main>);
}

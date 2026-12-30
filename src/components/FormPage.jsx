// FormPage.jsx — shared two-column shell for form pages.
// Left side explains the flow, right side shows the form.
export default function FormPage({ title, subtitle, points, children }) {
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-5">
      <section className="rounded-4xl bg-brand-100 p-8 lg:col-span-2">
        <span className="chip bg-white">CreatorHub</span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight">{title}</h1>
        <p className="mt-2 text-gray-600">{subtitle}</p>
        <ul className="mt-6 space-y-3 font-medium">
          {points.map(p=><li key={p}>✓ {p}</li>)}
        </ul>
      </section>
      <section className="card p-6 sm:p-8 lg:col-span-3">{children}</section>
    </main>
  );
}

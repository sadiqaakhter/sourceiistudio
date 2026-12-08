const services = [
  ['WhatsApp order workflows', 'Capture order details and send confirmations from a single workflow.'],
  ['CRM and follow-ups', 'Route new inquiries into your CRM and schedule follow-up reminders.'],
  ['Voice agents', 'Answer common questions and route callers to your team when they need help.'],
];

const samples = ['tqXGGlt_ZlU', 'OZh7zZvFkpc', 'lAS_RFZANlw'];

export default function Automation() {
  return (
    <div className="studio-inner mx-auto max-w-6xl px-6 pb-20 pt-28">
      <h1 className="text-4xl font-bold mb-4">AI Automation</h1>
      <p className="mb-8">Automate routine tasks like taking orders, following up with leads, and answering customer questions.</p>
      <div className="grid gap-5 md:grid-cols-3">
        {services.map(([name, description]) => (
          <article key={name} className="rounded-2xl border border-studio-ink/15 p-5">
            <h2 className="text-xl font-bold mb-2">{name}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <section id="ugc-ads" className="mt-14" aria-labelledby="ugc-heading">
        <h2 id="ugc-heading" className="text-3xl font-bold mb-3">UGC Video Ads</h2>
        <p className="mb-6">Watch short-form ad samples for product campaigns and social media.</p>
        <div className="grid gap-6 sm:grid-cols-3">
          {samples.map((id, index) => (
            <figure key={id} className="mx-auto w-full max-w-64">
              <a href={`https://www.youtube.com/shorts/${id}`} className="block" aria-label={`Watch UGC ad sample ${index + 1} on YouTube`}>
                <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" className="w-full rounded-2xl" />
                <span className="mt-3 block font-bold underline">Watch sample {index + 1} on YouTube</span>
              </a>
            </figure>
          ))}
        </div>
      </section>
      <a href="/contact/" className="story-button mt-10">Discuss your project →</a>
    </div>
  );
}

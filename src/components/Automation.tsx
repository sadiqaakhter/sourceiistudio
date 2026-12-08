const services = [
  ['Social Media Reels', 'Turn product briefs into vertical reels with hooks, scripts, and captions for Instagram and TikTok.'],
  ['Voice agents', 'Answer common questions and route callers to your team when they need help.'],
];

const samples = ['tqXGGlt_ZlU', 'OZh7zZvFkpc', 'lAS_RFZANlw'];

export default function Automation() {
  return (
    <div className="studio-inner mx-auto max-w-6xl px-6 pb-20 pt-28">
      <h1 className="text-4xl font-bold mb-4">AI Automation</h1>
      <p className="mb-8">Explore voice agents for customer inquiries and AI workflows for producing social media reels and YouTube videos.</p>
      <div className="grid gap-5 md:grid-cols-2">
        {services.map(([name, description]) => (
          <article key={name} className="rounded-2xl border border-studio-ink/15 p-5">
            <h2 className="text-xl font-bold mb-2">{name}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <section id="youtube-automation" className="mt-14" aria-labelledby="youtube-heading">
        <h2 id="youtube-heading" className="text-3xl font-bold mb-3">AI YouTube Automation</h2>
        <p className="mb-6">Two sample workflows for planning, producing, and publishing YouTube videos.</p>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-studio-ink/15 bg-white p-5">
            <h3 className="mb-4 text-xl font-bold">YouTube Shorts workflow</h3>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Turn an approved product brief into a short script, shot list, and caption draft.</li>
              <li>Match the script to approved footage and prepare the vertical edit.</li>
              <li>Review the video and captions, then queue the approved Short for publishing.</li>
            </ol>
          </article>
          <article className="rounded-2xl border border-studio-ink/15 bg-white p-5">
            <h3 className="mb-4 text-xl font-bold">Long-form explainer workflow</h3>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Use source notes to draft an outline, narration, and visual plan.</li>
              <li>Prepare voiceover, captions, thumbnail options, and YouTube chapters.</li>
              <li>Fact-check the script and review the final edit before scheduling the upload.</li>
            </ol>
          </article>
        </div>
      </section>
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

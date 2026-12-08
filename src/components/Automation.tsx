const services = [
  ['Social Media Reels', 'Turn product briefs into vertical reels with hooks, scripts, and captions for Instagram and TikTok.'],
];

const samples = ['tqXGGlt_ZlU', 'OZh7zZvFkpc', 'lAS_RFZANlw'];

export default function Automation() {
  return (
    <div className="studio-inner mx-auto max-w-6xl px-6 pb-20 pt-28">
      <h1 className="text-4xl font-bold mb-4">AI Automation</h1>
      <p className="mb-8">Explore AI workflows for producing social media reels and YouTube videos.</p>
      <div className="grid gap-5">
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
      <section id="youtube-video-samples" className="mt-14" aria-labelledby="youtube-samples-heading">
        <h2 id="youtube-samples-heading" className="text-3xl font-bold mb-6">YouTube Video Samples</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <figure>
            <video aria-labelledby="book-promo-title" className="aspect-video w-full rounded-2xl bg-black" controls playsInline preload="metadata">
              <source src="/videos/book-promo-sample.mp4" type="video/mp4" />
              <a href="/videos/book-promo-sample.mp4">Open the book promo video</a>
            </video>
            <figcaption id="book-promo-title" className="mt-3 text-xl font-bold">Book Promo</figcaption>
          </figure>
          <figure>
            <video aria-labelledby="cartoon-sample-title" className="aspect-video w-full rounded-2xl bg-black" controls playsInline preload="metadata">
              <source src="/videos/3d-cartoon-sample.mp4" type="video/mp4" />
              <a href="/videos/3d-cartoon-sample.mp4">Open the 3D cartoon video</a>
            </video>
            <figcaption id="cartoon-sample-title" className="mt-3 text-xl font-bold">3D Cartoon for YouTube</figcaption>
          </figure>
        </div>
      </section>
      <section id="youtube-thumbnail-design" className="mt-14" aria-labelledby="thumbnail-heading">
        <h2 id="thumbnail-heading" className="text-3xl font-bold mb-3">YouTube Thumbnail Design</h2>
        <p className="mb-6">Custom thumbnails for YouTube episodes, with clear titles and artwork that reads at small sizes.</p>
        <figure className="max-w-3xl">
          <img src="/images/automation/chicken-and-banana-thumbnail.webp" alt="Chicken and Banana cartoon characters beside the episode title on a colorful TaleWhims thumbnail" width="1280" className="w-full rounded-2xl" loading="lazy" />
          <figcaption className="mt-3 font-bold">Chicken &amp; Banana · TaleWhims</figcaption>
        </figure>
      </section>
      <section id="book-promotion-social-posts" className="mt-14" aria-labelledby="book-posts-heading">
        <h2 id="book-posts-heading" className="text-3xl font-bold mb-3">Book Promotion Social Posts</h2>
        <p className="mb-6">Social media designs for TaleWhims coloring books, using cover mockups and campaign artwork.</p>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {[
            ['cute-girl', 'Cute Girl'],
            ['fire-breathing-dragon', 'The Fire-Breathing Dragon'],
            ['farm-friends', 'Farm Friends'],
            ['cute-penguin', 'Cute Penguin'],
          ].map(([slug, title]) => (
            <figure key={slug}>
              <a className="block" href={`/images/automation/${slug}-promo.webp`} aria-label={`View ${title} promotional artwork at full size`}>
                <img src={`/images/automation/${slug}-promo.webp`} alt={`${title} coloring book promotional post`} width="700" height="933" className="w-full rounded-2xl" loading="lazy" />
              </a>
              <figcaption className="mt-3 font-bold">{title}</figcaption>
            </figure>
          ))}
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

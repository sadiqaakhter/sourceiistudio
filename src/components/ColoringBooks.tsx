export default function ColoringBooks() {
  return (
    <div className="studio-inner" style={{ maxWidth: 1120, margin: '0 auto', padding: '110px 24px 72px' }}>
      <h1 className="text-4xl font-bold my-5">Printable Coloring Books</h1>
      <p className="mb-8">Browse printable PDF coloring books from the Talewhims collection. Preview sample pages and find a book to print at home.</p>
      <div className="grid gap-8 md:grid-cols-2 items-start">
        <img className="w-full rounded-2xl" src="/images/shop/cute-penguin-cover.webp"
          alt="Cute Penguin Coloring Book cover and sample artwork" />
        <div>
          <h2 className="text-2xl font-bold mb-2">Cute Penguin Coloring Book</h2>
          <p>By Sadiqa Akhter</p>
          <p className="my-4">Cozy scarves, snowy scenes, and playful penguins with bold outlines for ages 4–8.</p>
          <p>Printable PDF</p>
          <p className="text-2xl font-bold my-3">$5 USD</p>
          <p role="status">Checkout coming soon.</p>
        </div>
      </div>
      <section className="mt-12" aria-labelledby="sample-pages">
        <h2 id="sample-pages" className="text-2xl font-bold mb-4">Cute Penguin sample pages</h2>
        <img className="w-full rounded-2xl" src="/images/shop/cute-penguin-pages.webp"
          alt="Preview of six penguin coloring pages with winter and holiday scenes" loading="lazy" />
      </section>
    </div>
  );
}

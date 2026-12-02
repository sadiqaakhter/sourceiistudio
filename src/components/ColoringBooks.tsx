const books = [
  {
    slug: 'cute-penguin',
    title: 'Cute Penguin Coloring Book',
    description: 'Cozy scarves, snowy scenes, and playful penguins with bold outlines for ages 4–8.',
    sampleAlt: 'Six penguin coloring pages with winter and holiday scenes',
    price: '$5 USD',
  },
  {
    slug: 'cute-cat',
    title: 'Cute Cat Coloring Book',
    series: 'Cute Animals · Book 2',
    description: 'Playful kittens climb trees, chase butterflies, and go on little adventures. Bold outlines make this printable coloring book easy to enjoy for ages 4–8.',
    sampleAlt: 'Cat coloring pages with butterflies, woodland scenes, and a kitten picnic',
    price: '$5 USD',
  },
];

export default function ColoringBooks() {
  return (
    <div className="studio-inner" style={{ maxWidth: 1120, margin: '0 auto', padding: '110px 24px 72px' }}>
      <h1 className="text-4xl font-bold my-5">Printable Coloring Books</h1>
      <p className="mb-8">Browse printable PDF coloring books from the Talewhims collection. Preview sample pages and find a book to print at home.</p>
      <div className="grid gap-10 md:grid-cols-2 items-start">
        {books.map(book => (
          <article key={book.slug} id={book.slug} aria-labelledby={book.slug + '-title'}>
            <img className="w-full rounded-2xl object-contain" src={`/images/shop/${book.slug}-cover.webp`}
              alt={book.title + ' cover and sample artwork'} />
            <h2 id={book.slug + '-title'} className="text-2xl font-bold mt-5 mb-2 text-center">{book.title}</h2>
            {book.series && <p>{book.series}</p>}
            <p>By Sadiqa Akhter</p>
            <p className="my-4">{book.description}</p>
            <p>Printable PDF</p>
            <p className="text-2xl font-bold my-3">{book.price}</p>
            <p>Checkout coming soon.</p>
            <details className="mt-4">
              <summary className="cursor-pointer font-bold">Preview sample pages</summary>
              <img className="mt-4 w-full rounded-2xl" src={`/images/shop/${book.slug}-pages.webp`}
                alt={book.sampleAlt} loading="lazy" />
            </details>
          </article>
        ))}
      </div>
    </div>
  );
}

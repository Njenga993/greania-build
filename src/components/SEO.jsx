import { company } from '../data/company';

// React 19 moves <title>, <meta> and <link> into the document head by itself.
function SEO({ title, description, path = '/' }) {
  const url = company.url + path;
  const image = `${company.url}/og-image.jpg`;
  const business = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${company.url}/#business`,
    name: company.name,
    url: company.url,
    image,
    telephone: company.phone,
    email: company.email,
    foundingDate: '2020',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Greania Plaza, Gilgil Road',
      addressLocality: 'Gilgil',
      addressRegion: 'Nakuru County',
      addressCountry: 'KE',
    },
    openingHours: ['Mo-Fr 08:00-17:00', 'Sa 09:00-13:00'],
    areaServed: ['Nakuru', 'Nairobi', 'Kiambu', 'Kajiado', 'Machakos', 'Kenya'],
  };

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(business)}</script>
    </>
  );
}

export default SEO;

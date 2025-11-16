import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

export function SEO({ title, description, keywords, ogImage, canonicalUrl }: SEOProps) {
  const baseUrl = 'https://ferreirapremoldados.com.br';
  const fullTitle = `${title} | Ferreira Pré-Moldados`;
  const defaultImage = `${baseUrl}/og-image.jpg`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage || defaultImage} />
      <meta property="og:url" content={canonicalUrl || baseUrl} />
      <meta property="og:site_name" content="Ferreira Pré-Moldados" />
      <meta property="og:locale" content="pt_BR" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage || defaultImage} />

      <link rel="canonical" href={canonicalUrl || baseUrl} />

      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow" />

      <meta name="author" content="Ferreira Pré-Moldados" />
      <meta name="geo.region" content="BR-RS" />
      <meta name="geo.placename" content="Viamão" />
      <meta name="geo.position" content="-30.1165607;-50.8096892" />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Ferreira Pré-Moldados",
          "description": "Fabricação e instalação de muros de placas pré-moldadas em Viamão, Porto Alegre e região metropolitana - RS",
          "url": baseUrl,
          "logo": `${baseUrl}/logo.png`,
          "image": `${baseUrl}/meta-image.png`,
          "telephone": "+55-51-3434-2676",
          "email": "ferreirapremoldados22@gmail.com",
          "priceRange": "$$",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Rod. Tapir Rocha, 22516",
            "addressLocality": "Viamão",
            "addressRegion": "RS",
            "postalCode": "94400-000",
            "addressCountry": "BR"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "-30.1165607",
            "longitude": "-50.8096892"
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "08:00",
              "closes": "18:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Saturday",
              "opens": "08:00",
              "closes": "12:00"
            }
          ],
          "sameAs": [
            "https://www.instagram.com/ferreira.premoldados",
            "https://www.facebook.com/Ferreirapremoldados.RS/",
            "https://www.tiktok.com/@ferreira.premoldados"
          ],
          "areaServed": [
            {
              "@type": "City",
              "name": "Viamão"
            },
            {
              "@type": "City",
              "name": "Porto Alegre"
            },
            {
              "@type": "City",
              "name": "Alvorada"
            },
            {
              "@type": "City",
              "name": "Gravataí"
            },
            {
              "@type": "City",
              "name": "Cachoeirinha"
            },
            {
              "@type": "City",
              "name": "Canoas"
            },
            {
              "@type": "City",
              "name": "Guaíba"
            },
            {
              "@type": "City",
              "name": "Eldorado do Sul"
            },
            {
              "@type": "City",
              "name": "Novo Hamburgo"
            },
            {
              "@type": "City",
              "name": "São Leopoldo"
            },
            {
              "@type": "City",
              "name": "Sapucaia do Sul"
            },
            {
              "@type": "City",
              "name": "Esteio"
            },
            {
              "@type": "City",
              "name": "Sapiranga"
            },
            {
              "@type": "City",
              "name": "Campo Bom"
            },
            {
              "@type": "City",
              "name": "Dois Irmãos"
            },
            {
              "@type": "City",
              "name": "Nova Santa Rita"
            },
            {
              "@type": "City",
              "name": "Charqueadas"
            },
            {
              "@type": "City",
              "name": "Triunfo"
            },
            {
              "@type": "City",
              "name": "Montenegro"
            },
            {
              "@type": "City",
              "name": "São Jerônimo"
            },
            {
              "@type": "City",
              "name": "Portão"
            },
            {
              "@type": "City",
              "name": "Estância Velha"
            },
            {
              "@type": "City",
              "name": "Ivoti"
            },
            {
              "@type": "City",
              "name": "Parobé"
            },
            {
              "@type": "City",
              "name": "Taquara"
            },
            {
              "@type": "City",
              "name": "Rolante"
            },
            {
              "@type": "City",
              "name": "Igrejinha"
            },
            {
              "@type": "City",
              "name": "Três Coroas"
            },
            {
              "@type": "City",
              "name": "Santo Antônio da Patrulha"
            },
            {
              "@type": "City",
              "name": "Glorinha"
            },
            {
              "@type": "City",
              "name": "Arambaré"
            },
            {
              "@type": "City",
              "name": "Barra do Ribeiro"
            },
            {
              "@type": "City",
              "name": "Sentinela do Sul"
            },
            {
              "@type": "City",
              "name": "Sertão Santana"
            },
            {
              "@type": "City",
              "name": "General Câmara"
            },
            {
              "@type": "City",
              "name": "Mariana Pimentel"
            },
            {
              "@type": "City",
              "name": "Pantano Grande"
            },
            {
              "@type": "City",
              "name": "Barão do Triunfo"
            },
            {
              "@type": "City",
              "name": "Butiá"
            },
            {
              "@type": "City",
              "name": "Minas do Leão"
            },
            {
              "@type": "City",
              "name": "São Sebastião do Caí"
            },
            {
              "@type": "City",
              "name": "Brochier"
            },
            {
              "@type": "City",
              "name": "Capela de Santana"
            },
            {
              "@type": "City",
              "name": "Harmonia"
            },
            {
              "@type": "City",
              "name": "Lindolfo Collor"
            },
            {
              "@type": "City",
              "name": "Maratá"
            },
            {
              "@type": "City",
              "name": "Nova Hartz"
            },
            {
              "@type": "City",
              "name": "Picada Café"
            },
            {
              "@type": "City",
              "name": "Presidente Lucena"
            },
            {
              "@type": "City",
              "name": "Riozinho"
            },
            {
              "@type": "City",
              "name": "Salvador do Sul"
            },
            {
              "@type": "City",
              "name": "Santa Maria do Herval"
            },
            {
              "@type": "City",
              "name": "São José do Sul"
            },
            {
              "@type": "City",
              "name": "São Pedro da Serra"
            },
            {
              "@type": "City",
              "name": "Tupandi"
            },
            {
              "@type": "City",
              "name": "Vale Real"
            },
            {
              "@type": "City",
              "name": "Araricá"
            },
            {
              "@type": "City",
              "name": "Caraá"
            },
            {
              "@type": "City",
              "name": "Gramado"
            },
            {
              "@type": "City",
              "name": "Canela"
            },
            {
              "@type": "City",
              "name": "Nova Petrópolis"
            },
            {
              "@type": "City",
              "name": "Osório"
            },
            {
              "@type": "City",
              "name": "Tramandaí"
            },
            {
              "@type": "City",
              "name": "Capão da Canoa"
            },
            {
              "@type": "City",
              "name": "Torres"
            },
            {
              "@type": "City",
              "name": "Imbé"
            },
            {
              "@type": "City",
              "name": "Xangri-lá"
            },
            {
              "@type": "City",
              "name": "Arroio do Sal"
            },
            {
              "@type": "City",
              "name": "Cidreira"
            },
            {
              "@type": "City",
              "name": "Balneário Pinhal"
            },
            {
              "@type": "City",
              "name": "Palmares do Sul"
            },
            {
              "@type": "City",
              "name": "Mostardas"
            },
            {
              "@type": "City",
              "name": "Tavares"
            },
            {
              "@type": "City",
              "name": "Camaquã"
            },
            {
              "@type": "City",
              "name": "Tapes"
            }
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Produtos e Serviços",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Muro Pré-Moldado",
                  "description": "Fabricação e instalação de muros pré-moldados"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Product",
                  "name": "Gradil de Ponta",
                  "description": "Gradil pré-moldado com pontas decorativas"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Product",
                  "name": "Placa Cega",
                  "description": "Placas cegas para total privacidade"
                }
              }
            ]
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "87",
            "bestRating": "5",
            "worstRating": "1"
          },
          "review": [
            {
              "@type": "Review",
              "author": {
                "@type": "Person",
                "name": "Cliente Porto Alegre"
              },
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": "5",
                "bestRating": "5"
              },
              "reviewBody": "Excelente qualidade dos muros pré-moldados. Equipe profissional e instalação rápida."
            },
            {
              "@type": "Review",
              "author": {
                "@type": "Person",
                "name": "Cliente Viamão"
              },
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": "5",
                "bestRating": "5"
              },
              "reviewBody": "Muito satisfeito com o serviço. Muro ficou perfeito e o atendimento foi ótimo desde o orçamento até a finalização."
            }
          ]
        })}
      </script>
    </Helmet>
  );
}

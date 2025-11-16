import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Instagram, Facebook } from 'lucide-react';
import { useEffect } from 'react';

export function Products() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);
  const products = [
    {
      id: 'placa-bipartida',
      name: 'Muro de Placa Bipartida',
      description: 'Versatilidade para diferentes alturas de muro. Permite combinações criativas e ajustes conforme necessidade do projeto.',
      images: [
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/e6143a3215e42105be27d35da7d8cfe5.png',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/19de2d1533dac866fbd152fc1b99d78c.png',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/7ce98ec648ded7d7a389716677fe5d10.jpg'
      ],
      features: [
        'Flexibilidade de altura',
        'Combinação de padrões',
        'Instalação versátil',
        'Ótimo acabamento',
        'Resistência garantida'
      ],
      applications: ['Residências', 'Propriedades rurais', 'Áreas mistas', 'Projetos personalizados']
    },
    {
      id: 'muro-cego',
      name: 'Muro de Placas Cegas',
      description: 'Máxima privacidade e proteção. Ideal para quem busca total isolamento visual e acústico.',
      images: [
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/dc2f33490cf3399ba49cea3a205f0c5f.jpg',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/2fc2f144f14131f25ac5b8742802d851.jpg',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/7b3162817e2ea7720bb70fd08d5f96e8.jpg'
      ],
      features: [
        'Privacidade total',
        'Isolamento acústico',
        'Segurança máxima',
        'Superfície lisa',
        'Durabilidade extrema'
      ],
      applications: ['Residências', 'Empresas', 'Indústrias', 'Áreas de segurança']
    },
    {
      id: 'gradil-ponta',
      name: 'Muro Gradil de Ponta',
      description: 'Solução ideal para delimitação de áreas com design moderno e sofisticado. Perfeito para residências que buscam segurança sem abrir mão da estética.',
      images: [
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/9e86f6c4c81dc4e93867d3f1baafec5e.jpg',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/ecda85d4d087b6c4002951188f440d18.jpg',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/807b6b8a359872410ddd2d4919ff9fd0.jpg'
      ],
      features: [
        'Design moderno e elegante',
        'Permite ventilação e iluminação',
        'Resistente a intempéries',
        'Baixa manutenção',
        'Instalação rápida'
      ],
      applications: ['Residências', 'Condomínios', 'Áreas comerciais', 'Delimitação de terrenos']
    },
    {
      id: 'gradil-moldura',
      name: 'Muro Gradil Moldura',
      description: 'Acabamento premium com moldura decorativa que agrega valor estético ao projeto. Ideal para quem busca sofisticação.',
      images: [
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/63cc41e53c521690631d58ec2b86ff44.jpg',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/7d6d5e498737aff7dfe5d927f033c88b.jpg',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/0869b2d11e548aeba329e6779ddf184d.jpg'
      ],
      features: [
        'Acabamento sofisticado',
        'Moldura decorativa',
        'Diversas opções de design',
        'Alta durabilidade',
        'Fácil instalação'
      ],
      applications: ['Residências de alto padrão', 'Empresas', 'Condomínios exclusivos']
    },
    {
      id: 'placa-cega-moldura',
      name: 'Muro Placa Cega Moldura',
      description: 'União perfeita entre privacidade e elegância. Design sofisticado com moldura decorativa para máximo impacto visual.',
      images: [
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/745aa466a4d7be027e1d0337cd72337c.jpg',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/a5164db299cf783e6e6c2a3a9cc7483b.png',
        'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/047d5763838c01107bfafdcdb5b285ae.jpg'
      ],
      features: [
        'Design premium',
        'Privacidade completa',
        'Moldura elegante',
        'Acabamento superior',
        'Valorização imobiliária'
      ],
      applications: ['Alto padrão', 'Condomínios fechados', 'Áreas nobres']
    }
  ];

  return (
    <>
      <SEO
        title="Produtos Pré-Moldados | Muros, Gradis e Placas de Concreto"
        description="Catálogo completo de muros pré-moldados: gradil de ponta, gradil moldura, placa bipartida, placa cega, galpões pré-fabricados. Concreto de alta resistência. Veja fotos e características!"
        keywords="muro pré-moldado, muro pre moldado, gradil pré-moldado, gradil de ponta, gradil moldura, placa de concreto, placa cega, placa bipartida, muro cego, painel de concreto, cerca pré-moldada, muro pronto, tipos de muro, modelos de muro, galpão pré-fabricado, estrutura pré-moldada, muro residencial, muro industrial"
        canonicalUrl="https://ferreirapremoldados.com.br/produtos"
      />

      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nossos Produtos</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluções completas em pré-moldados com qualidade superior e design moderno para todos os tipos de projetos
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {products.map((product, index) => (
              <div
                key={product.id}
                id={product.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center scroll-mt-24 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-2xl p-8 shadow-xl">
                    <div className="grid grid-cols-3 gap-4">
                      {product.images.map((image, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
                        >
                          <img
                            src={image}
                            alt={`${product.name} - ${idx + 1}`}
                            loading="lazy"
                            className="w-full h-48 object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                    {product.name}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-primary mb-3">
                      Características
                    </h3>
                    <ul className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-accent-green mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-primary mb-3">
                      Aplicações
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app, idx) => (
                        <span
                          key={idx}
                          className="bg-primary-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/contato"
                    className="inline-flex items-center bg-accent-green hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    Solicitar Orçamento
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Não Encontrou o Que Procura?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Trabalhamos com projetos personalizados. Entre em contato e conte-nos sobre sua necessidade!
          </p>
          <Link
            to="/contato"
            className="inline-flex items-center bg-accent-green hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg mb-12"
          >
            Falar com Especialista
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>

          <div className="pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-primary mb-6">Redes Sociais</h3>
            <div className="flex justify-center space-x-4">
              <a
                href="https://www.instagram.com/ferreira.premoldados"
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                aria-label="Instagram"
              >
                <Instagram className="w-8 h-8 text-white" />
              </a>
              <a
                href="https://www.facebook.com/Ferreirapremoldados.RS/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                aria-label="Facebook"
              >
                <Facebook className="w-8 h-8 text-white" />
              </a>
              <a
                href="https://www.tiktok.com/@ferreira.premoldados"
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                aria-label="TikTok"
              >
                <img src="/icon-tiktok.svg" alt="" className="w-8 h-8" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

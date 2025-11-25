import { SEO } from '../components/SEO';
import { FAQ } from '../components/FAQ';
import { Shield, Zap, Award, TrendingUp, CheckCircle, ArrowRight, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  const features = [
    {
      icon: Shield,
      title: 'Segurança Garantida',
      description: 'Proteção robusta para sua propriedade com materiais de alta qualidade'
    },
    {
      icon: Zap,
      title: 'Instalação Rápida',
      description: 'Montagem ágil sem comprometer a qualidade do serviço'
    },
    {
      icon: Award,
      title: 'Qualidade Superior',
      description: 'Concreto de primeira linha com acabamento impecável'
    },
    {
      icon: TrendingUp,
      title: 'Custo-Benefício',
      description: 'Melhor relação custo-benefício do mercado gaúcho'
    }
  ];

  const products = [
    {
      id: 'gradil-ponta',
      name: 'Muro Gradil de Ponta',
      description: 'Solução ideal para delimitação com design moderno',
      image: 'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/9e86f6c4c81dc4e93867d3f1baafec5e.jpg'
    },
    {
      id: 'muro-cego',
      name: 'Muro de Placas Cegas',
      description: 'Máxima privacidade e proteção',
      image: 'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/dc2f33490cf3399ba49cea3a205f0c5f.jpg'
    },
    {
      id: 'placa-bipartida',
      name: 'Muro de Placa Bipartida',
      description: 'Versatilidade para diferentes alturas de muro',
      image: 'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/e6143a3215e42105be27d35da7d8cfe5.png'
    },
    {
      id: 'gradil-moldura',
      name: 'Muro Gradil Moldura',
      description: 'Acabamento premium com moldura decorativa',
      image: 'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/63cc41e53c521690631d58ec2b86ff44.jpg'
    },
    {
      id: 'placa-cega-moldura',
      name: 'Muro Placa Cega Moldura',
      description: 'Privacidade total com design elegante',
      image: 'https://ferreirapremoldados.my.canva.site/c-pia-de-cat-logo-de-produtos-ferreira/_assets/media/745aa466a4d7be027e1d0337cd72337c.jpg'
    }
  ];

  const benefits = [
    'Durabilidade superior ao alvenaria tradicional',
    'Resistência a intempéries e clima extremo',
    'Manutenção mínima ao longo dos anos',
    'Instalação até 5x mais rápida que muros convencionais',
    'Design moderno e estética premium',
    'Garantia de qualidade e procedência'
  ];

  return (
    <>
      <SEO
        title="Muros Pré-Moldados em Viamão e Porto Alegre RS"
        description="Muros pré-moldados de alta qualidade em Viamão, Porto Alegre e região. Fabricação própria de placas de concreto, gradil pré-moldado e galpões. Instalação rápida e orçamento grátis. 15 anos de experiência no RS."
        keywords="muro pré-moldado, muros pré-moldados, pré moldado, pre moldado, premoldado, placa de concreto, placas de concreto, muro de concreto, gradil pré-moldado, gradil pre moldado, muro pronto, cerca pré-moldada, painel pré-moldado, muro pré fabricado, pré moldados rs, premoldados porto alegre, muro viamão, muros prontos, construção de muro, empresa de pré-moldados, fábrica de pré-moldados, instalação de muro, muro residencial, muro comercial, muro industrial, cercamento, fechamento de terreno, galpão pré-fabricado"
        canonicalUrl="https://ferreirapremoldados.com.br/"
      />

      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/muro-frente-casa.jpg')] opacity-20 bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/80 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Muros Pré-Moldados Viamão e Porto Alegre
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 leading-relaxed">
              Fabricação e instalação de muros pré-moldados com 15 anos de experiência no Rio Grande do Sul
            </p>
            <p className="text-lg mb-6 text-gray-200">
              A Ferreira Pré-Moldados é referência em muros pré-moldados em Viamão, Porto Alegre e toda região metropolitana do RS. Oferecemos soluções completas em placas de concreto pré-moldadas, gradil pré-moldado, cercas, galpões e estruturas pré-fabricadas. Nossa empresa atua há mais de 15 anos no mercado gaúcho, garantindo qualidade superior, instalação rápida e os melhores preços da região.
            </p>
            <p className="text-lg mb-10 text-gray-300">
              Trabalhamos com fabricação própria de muros pré-moldados, utilizando concreto de primeira linha e tecnologia moderna. Atendemos residências, empresas, indústrias, condomínios, sítios e fazendas em toda região metropolitana de Porto Alegre, Serra Gaúcha e Litoral Norte. Nossos muros pré-moldados são a solução ideal para quem busca segurança, durabilidade e economia.
            </p>
            <div className="sr-only">
              Atendemos: Viamão, Porto Alegre, Alvorada, Gravataí, Cachoeirinha, Canoas, Guaíba, Eldorado do Sul, Novo Hamburgo, São Leopoldo, Sapucaia do Sul, Esteio, Sapiranga, Campo Bom, Dois Irmãos, Nova Santa Rita, Charqueadas, Triunfo, Montenegro, São Jerônimo, Portão, Estância Velha, Ivoti, Parobé, Taquara, Rolante, Igrejinha, Três Coroas, Santo Antônio da Patrulha, Glorinha, Arambaré, Barra do Ribeiro, Sentinela do Sul, Sertão Santana, General Câmara, Mariana Pimentel, Pantano Grande, Barão do Triunfo, Butiá, Minas do Leão, São Sebastião do Caí, Brochier, Capela de Santana, Harmonia, Lindolfo Collor, Maratá, Nova Hartz, Picada Café, Presidente Lucena, Riozinho, Salvador do Sul, Santa Maria do Herval, São José do Sul, São Pedro da Serra, Tupandi, Vale Real, Araricá, Caraá, Gramado, Canela, Nova Petrópolis, Osório, Tramandaí, Capão da Canoa, Torres, Imbé, Xangri-lá, Arroio do Sal, Cidreira, Balneário Pinhal, Palmares do Sul, Mostardas, Tavares, Camaquã, Tapes. Muros pré-moldados, placas de concreto, gradil pré-moldado, muro pronto, cerca pré-moldada, instalação de muro, fabricação própria.
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contato"
                className="inline-flex items-center justify-center bg-accent-green hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg"
              >
                Solicitar Orçamento
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/produtos"
                className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-lg transition-colors border border-white/20"
              >
                Ver Produtos
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Por Que Escolher a Ferreira Pré-Moldados?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Anos de experiência no mercado gaúcho, entregando soluções com qualidade e confiança
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-green to-green-700 rounded-xl mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Nossos Produtos
            </h2>
            <p className="text-lg text-gray-600">
              Soluções completas em pré-moldados para todos os tipos de propriedades
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={`${product.name} - Muro pré-moldado de concreto em Viamão e Porto Alegre RS`}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <Link
                    to={`/produtos#${product.id}`}
                    className="text-accent-green hover:text-green-700 font-medium inline-flex items-center"
                  >
                    Saiba mais
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/produtos"
              className="inline-flex items-center bg-accent-green hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg"
            >
              Ver Todos os Produtos
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Vantagens dos Muros Pré-Moldados
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Tecnologia moderna e materiais de primeira linha para garantir a melhor solução em proteção e estética para sua propriedade.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-accent-green mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <video
                  src="/video-muro-cinza.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-accent-green text-white p-4 md:p-8 rounded-xl shadow-xl max-w-[200px] md:max-w-xs">
                <p className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">15+</p>
                <p className="text-sm md:text-lg leading-tight">Anos de experiência no mercado</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Pronto para Transformar Sua Propriedade?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Entre em contato conosco e solicite um orçamento sem compromisso. Nossa equipe está pronta para atendê-lo!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center bg-accent-green hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg"
            >
              Solicitar Orçamento Grátis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <a
              href="tel:+555134342676"
              className="inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-primary font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Ligar Agora: (51) 3434-2676
            </a>
          </div>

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

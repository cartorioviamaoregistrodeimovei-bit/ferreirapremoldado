import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { Award, Target, Users, TrendingUp, Shield, Heart, ArrowRight, Instagram, Facebook } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Shield,
      title: 'Qualidade',
      description: 'Compromisso com materiais de primeira linha e processos rigorosos de controle'
    },
    {
      icon: Heart,
      title: 'Confiança',
      description: 'Transparência e honestidade em todas as relações com nossos clientes'
    },
    {
      icon: Users,
      title: 'Atendimento',
      description: 'Equipe dedicada a oferecer a melhor experiência do início ao fim'
    },
    {
      icon: TrendingUp,
      title: 'Inovação',
      description: 'Constante busca por melhorias e novas tecnologias em pré-moldados'
    }
  ];

  const differentials = [
    {
      title: 'Fabricação Própria',
      description: 'Controle total sobre a qualidade dos produtos, do início ao fim da produção'
    },
    {
      title: 'Equipe Experiente',
      description: 'Profissionais qualificados com anos de experiência em instalação de pré-moldados'
    },
    {
      title: 'Atendimento Regionalizado',
      description: 'Conhecimento profundo do mercado gaúcho e das necessidades locais'
    },
    {
      title: 'Projetos Personalizados',
      description: 'Soluções sob medida para cada tipo de terreno e necessidade específica'
    },
    {
      title: 'Prazos Garantidos',
      description: 'Compromisso com cronogramas estabelecidos e entregas pontuais'
    },
    {
      title: 'Pós-Venda Diferenciado',
      description: 'Suporte contínuo e assistência mesmo após a conclusão do projeto'
    }
  ];

  return (
    <>
      <SEO
        title="Sobre Nós | Ferreira Pré-Moldados - 15 Anos de Experiência"
        description="Empresa especializada em muros pré-moldados com mais de 15 anos de experiência. Fábrica própria, equipe qualificada e milhares de projetos executados no RS."
        keywords="empresa de pré-moldados, fábrica de muros, fabricante de pré-moldados, empresa de muros, ferreira pré-moldados, pré-moldados viamão, empresa confiável, tradição em muros, experiência em pré-moldados, empresa familiar, negócio sólido"
        canonicalUrl="https://ferreirapremoldados.com.br/sobre"
      />

      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Sobre a Ferreira Pré-Moldados</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Tradição, qualidade e compromisso com a segurança das famílias gaúchas
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Nossa História
              </h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  A Ferreira Pré-Moldados nasceu da visão de oferecer soluções de qualidade superior
                  em muros e estruturas pré-moldadas para residências, empresas e propriedades rurais
                  na região de Viamão e Porto Alegre.
                </p>
                <p>
                  Com mais de 15 anos de experiência no mercado gaúcho, nos consolidamos como referência
                  em fabricação e instalação de muros de placas pré-moldadas, combinando tradição,
                  tecnologia e atendimento personalizado.
                </p>
                <p>
                  Nossa missão é proporcionar segurança, privacidade e valorização imobiliária através
                  de produtos de alta qualidade e serviços profissionais. Cada projeto é tratado com
                  dedicação e expertise acumulada ao longo dos anos.
                </p>
                <p>
                  Hoje, somos reconhecidos pela excelência dos nossos produtos, rapidez na instalação
                  e compromisso com a satisfação dos nossos clientes. Continuamos crescendo, mas sem
                  perder nossa essência: qualidade que você merece e proteção que você precisa.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/muro-construcao.jpg"
                alt="Instalação de muros pré-moldados"
                loading="lazy"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-accent-green text-white p-8 rounded-xl shadow-xl">
                <div className="flex items-center space-x-4">
                  <Award className="w-12 h-12" />
                  <div>
                    <p className="text-3xl font-bold">15+</p>
                    <p className="text-sm">Anos no Mercado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="/muro-detalhe.jpg"
                alt="Missão e valores"
                loading="lazy"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="mb-12">
                <div className="flex items-center space-x-3 mb-4">
                  <Target className="w-8 h-8 text-accent-green" />
                  <h2 className="text-3xl font-bold text-primary">Nossa Missão</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Fornecer soluções em pré-moldados de concreto com excelência em qualidade,
                  segurança e atendimento, contribuindo para a proteção e valorização das
                  propriedades dos nossos clientes.
                </p>
              </div>

              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <TrendingUp className="w-8 h-8 text-accent-green" />
                  <h2 className="text-3xl font-bold text-primary">Nossa Visão</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Ser reconhecida como a empresa líder em pré-moldados no Rio Grande do Sul,
                  referência em inovação, qualidade e satisfação dos clientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Nossos Valores
            </h2>
            <p className="text-lg text-gray-600">
              Os pilares que guiam cada decisão e ação da nossa empresa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-green to-green-600 rounded-xl mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossos Diferenciais
            </h2>
            <p className="text-xl text-gray-300">
              O que nos torna únicos no mercado de pré-moldados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentials.map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-colors duration-300"
              >
                <h3 className="text-xl font-semibold mb-3 text-accent-green">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Faça Parte da Nossa História
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Junte-se aos centenas de clientes satisfeitos que confiaram na Ferreira Pré-Moldados
            para proteger e valorizar suas propriedades
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center bg-accent-green hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg"
            >
              Solicitar Orçamento
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/produtos"
              className="inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-primary font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Conhecer Produtos
            </Link>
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

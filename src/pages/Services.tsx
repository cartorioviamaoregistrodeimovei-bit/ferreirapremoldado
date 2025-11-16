import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { Hammer, Ruler, Package, Truck, Settings, HeadphonesIcon, ArrowRight, Clock, Instagram, Facebook } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Ruler,
      title: 'Consultoria e Medição',
      description: 'Visita técnica gratuita para análise do terreno, medições precisas e orientação sobre a melhor solução para seu projeto.',
      details: [
        'Visita técnica sem custo',
        'Análise do terreno e nivelamento',
        'Medições precisas',
        'Orientação técnica especializada',
        'Sugestão de produtos adequados'
      ]
    },
    {
      icon: Package,
      title: 'Fabricação Própria',
      description: 'Produção em nossa fábrica com controle rigoroso de qualidade, utilizando materiais de primeira linha.',
      details: [
        'Produção própria',
        'Controle de qualidade rigoroso',
        'Concreto de alta resistência',
        'Acabamento profissional',
        'Prazos garantidos'
      ]
    },
    {
      icon: Truck,
      title: 'Transporte e Logística',
      description: 'Entrega segura dos produtos até o local da instalação, com toda a logística necessária.',
      details: [
        'Transporte especializado',
        'Carga e descarga seguras',
        'Agendamento flexível',
        'Cobertura da região metropolitana',
        'Seguro de transporte'
      ]
    },
    {
      icon: Hammer,
      title: 'Instalação Profissional',
      description: 'Equipe técnica experiente para instalação rápida e precisa, seguindo todas as normas de segurança.',
      details: [
        'Equipe qualificada',
        'Instalação rápida e eficiente',
        'Ferramentas adequadas',
        'Limpeza do local',
        'Conferência final de qualidade'
      ]
    },
    {
      icon: Settings,
      title: 'Projetos Personalizados',
      description: 'Desenvolvemos soluções sob medida para atender necessidades específicas do seu projeto.',
      details: [
        'Análise de necessidades',
        'Desenvolvimento de projeto',
        'Adaptação às características do terreno',
        'Combinação de produtos',
        'Assessoria completa'
      ]
    },
    {
      icon: HeadphonesIcon,
      title: 'Pós-Venda',
      description: 'Suporte contínuo após a instalação, garantindo sua satisfação e tranquilidade.',
      details: [
        'Garantia de qualidade',
        'Suporte técnico',
        'Orientações de manutenção',
        'Atendimento ágil',
        'Assistência quando necessário'
      ]
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Contato Inicial',
      description: 'Entre em contato conosco por telefone, WhatsApp ou formulário. Agende uma visita técnica gratuita.'
    },
    {
      step: '02',
      title: 'Visita Técnica',
      description: 'Nossa equipe visita o local para medições, análise do terreno e orientação técnica especializada.'
    },
    {
      step: '03',
      title: 'Orçamento',
      description: 'Elaboramos um orçamento detalhado sem compromisso, com todas as especificações do projeto.'
    },
    {
      step: '04',
      title: 'Fabricação',
      description: 'Após aprovação, iniciamos a fabricação dos produtos com controle rigoroso de qualidade.'
    },
    {
      step: '05',
      title: 'Instalação',
      description: 'Agendamos a data ideal e realizamos a instalação completa com equipe especializada.'
    },
    {
      step: '06',
      title: 'Entrega Final',
      description: 'Conferência final, limpeza do local e orientações de manutenção. Sua satisfação garantida!'
    }
  ];

  return (
    <>
      <SEO
        title="Serviços | Instalação e Fabricação de Muros Pré-Moldados"
        description="Serviço completo de muros pré-moldados: medição gratuita, fabricação própria, transporte e instalação profissional. Equipe experiente. Orçamento sem compromisso!"
        keywords="instalação de muro, instalação muro pré-moldado, serviço de muro, colocação de muro, montagem de muro, fabricação de muro, construção de muro, empresa instaladora, serviço completo, mão de obra especializada, instalador de muro, construtor de muro, execução de muro, medição de terreno, orçamento de muro, projeto de muro, consultoria técnica"
        canonicalUrl="https://ferreirapremoldados.com.br/servicos"
      />

      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nossos Serviços</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Atendimento completo do início ao fim do seu projeto, com qualidade e profissionalismo
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Serviço Completo e Especializado
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Da consultoria à instalação final, cuidamos de cada detalhe para garantir sua satisfação
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-accent-green to-green-600 rounded-xl mb-6">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-700">
                      <span className="text-accent-green mr-2">•</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Como Funciona Nosso Processo
            </h2>
            <p className="text-lg text-gray-600">
              6 etapas simples para transformar seu projeto em realidade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <div
                key={index}
                className="relative bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-accent-green to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">{item.step}</span>
                </div>
                <div className="mt-4">
                  <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-accent-green to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Clock className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">Rapidez</h3>
              <p className="text-primary-50">Instalação até 5x mais rápida que muros convencionais</p>
            </div>
            <div>
              <Hammer className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">15+ Anos</h3>
              <p className="text-primary-50">De experiência e expertise no mercado gaúcho</p>
            </div>
            <div>
              <HeadphonesIcon className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">Suporte Total</h3>
              <p className="text-primary-50">Atendimento personalizado do início ao fim</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Pronto para Começar Seu Projeto?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Agende uma visita técnica gratuita e receba um orçamento personalizado sem compromisso
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center bg-accent-green hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg"
            >
              Agendar Visita Técnica Grátis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <a
              href="tel:+555134342676"
              className="inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-primary font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Ligar Agora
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

import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Facebook, Play } from 'lucide-react';
import { useEffect } from 'react';

export function Gallery() {
  const projects = [
    {
      id: 1,
      image: '/muro-portao.jpg',
      title: 'Muro com Portão',
      description: 'Instalação completa com gradil e portão'
    },
    {
      id: 2,
      image: '/muro-casa.jpg',
      title: 'Residência Completa',
      description: 'Muros de placas cegas para privacidade total'
    },
    {
      id: 3,
      image: '/muro-frente-casa.jpg',
      title: 'Frente Residencial',
      description: 'Design moderno e elegante'
    },
    {
      id: 4,
      image: '/muro-vegetacao.jpg',
      title: 'Integração com Paisagismo',
      description: 'Harmonia entre segurança e natureza'
    },
    {
      id: 5,
      image: '/muro-angulo.jpg',
      title: 'Gradil Moldura',
      description: 'Acabamento premium com moldura decorativa'
    },
    {
      id: 6,
      image: '/muro-alto-terreno.jpg',
      title: 'Muro Alto para Terreno',
      description: 'Solução para diferentes níveis de terreno'
    },
    {
      id: 7,
      image: '/muro-construcao.jpg',
      title: 'Instalação em Andamento',
      description: 'Processo rápido e profissional'
    },
    {
      id: 8,
      image: '/muro-detalhe.jpg',
      title: 'Detalhe de Acabamento',
      description: 'Qualidade superior em cada projeto'
    },
    {
      id: 9,
      image: '/muro-arame.jpg',
      title: 'Projeto com Tela',
      description: 'Complemento de segurança adicional'
    },
    {
      id: 10,
      image: '/palanques.jpg',
      title: 'Estruturas e Palanques',
      description: 'Soluções para diversos tipos de projetos'
    }
  ];

  const instagramPosts = [
    {
      id: 'DHYsFnesXtX',
      url: 'https://www.instagram.com/p/DHYsFnesXtX/',
      title: 'Instalação de Muro Pré-Moldado',
      description: 'Veja o processo completo de instalação'
    },
    {
      id: 'C7j1iXrRGHS',
      url: 'https://www.instagram.com/p/C7j1iXrRGHS/',
      title: 'Projeto Concluído',
      description: 'Resultado final de um dos nossos trabalhos'
    }
  ];

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <SEO
        title="Galeria de Fotos | Muros Pré-Moldados Instalados"
        description="Veja fotos reais de muros pré-moldados, gradis e placas de concreto instalados. Galeria completa com projetos residenciais, comerciais e industriais já executados."
        keywords="fotos de muros pré-moldados, fotos de gradil, fotos muro pronto, galeria de muros, projetos executados, trabalhos realizados, portfólio de muros, exemplos de muros, modelos instalados, obras concluídas, referencia de muro, antes e depois, muros prontos fotos"
        canonicalUrl="https://ferreirapremoldados.com.br/galeria"
      />

      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Galeria de Projetos</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Confira alguns dos projetos que executamos com excelência e dedicação
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Projetos Executados
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Cada projeto é único e realizado com o mesmo compromisso de qualidade e profissionalismo
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-gray-200">
                  <img
                    src={project.image}
                    alt={`${project.title} - Muro pré-moldado em Viamão e Porto Alegre RS`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    width="400"
                    height="300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-200">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Vídeos do Instagram
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Acompanhe nossos projetos em vídeo e veja o processo de instalação
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto mb-16">
            {instagramPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="p-4 md:p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Play className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-primary text-sm md:text-base truncate">{post.title}</h3>
                      <p className="text-xs md:text-sm text-gray-600 truncate">{post.description}</p>
                    </div>
                  </div>
                  <div className="w-full overflow-hidden">
                    <blockquote
                      className="instagram-media"
                      data-instgrm-permalink={post.url}
                      data-instgrm-version="14"
                      style={{
                        background: '#FFF',
                        border: 0,
                        borderRadius: '12px',
                        boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)',
                        margin: '1px auto',
                        maxWidth: '540px',
                        minWidth: '280px',
                        padding: 0,
                        width: 'calc(100% - 2px)'
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Seu Projeto Pode Ser o Próximo
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Transforme sua propriedade com muros pré-moldados de alta qualidade
            </p>
            <Link
              to="/contato"
              className="inline-flex items-center bg-accent-green hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg"
            >
              Solicitar Orçamento Gratuito
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Veja Mais nas Redes Sociais
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Acompanhe nossos projetos mais recentes e veja vídeos de instalações
          </p>

          <div className="pt-8">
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

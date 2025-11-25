import { Link } from 'react-router-dom';
import { Home, Search, Phone, ArrowLeft } from 'lucide-react';
import { SEO } from '../components/SEO';

export function NotFound() {
  return (
    <>
      <SEO
        title="Página Não Encontrada - 404"
        description="A página que você procura não existe. Visite nossa página inicial para ver nossos muros pré-moldados, placas de concreto e gradil em Viamão e Porto Alegre RS."
        canonicalUrl="https://ferreirapremoldados.com.br/404"
      />

      <div className="min-h-screen bg-gradient-to-br from-primary-900 via-primary-800 to-primary flex items-center justify-center px-4">
        <div className="max-w-2xl w-full text-center">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-accent-green mb-4">404</h1>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Página Não Encontrada
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Desculpe, a página que você está procurando não existe ou foi movida.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-semibold text-white mb-6">
              O que você pode fazer?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                to="/"
                className="flex items-center justify-center gap-3 bg-accent-green hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors"
              >
                <Home className="w-5 h-5" />
                Ir para Home
              </Link>

              <Link
                to="/produtos"
                className="flex items-center justify-center gap-3 bg-white/20 hover:bg-white/30 text-white font-semibold py-4 px-6 rounded-lg transition-colors border border-white/30"
              >
                <Search className="w-5 h-5" />
                Ver Produtos
              </Link>

              <Link
                to="/contato"
                className="flex items-center justify-center gap-3 bg-white/20 hover:bg-white/30 text-white font-semibold py-4 px-6 rounded-lg transition-colors border border-white/30"
              >
                <Phone className="w-5 h-5" />
                Contato
              </Link>

              <button
                onClick={() => window.history.back()}
                className="flex items-center justify-center gap-3 bg-white/20 hover:bg-white/30 text-white font-semibold py-4 px-6 rounded-lg transition-colors border border-white/30"
              >
                <ArrowLeft className="w-5 h-5" />
                Voltar
              </button>
            </div>
          </div>

          <div className="text-gray-400">
            <p className="mb-4">Procurando por algo específico?</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/produtos" className="text-accent-green hover:text-green-400 transition-colors">
                Muros Pré-Moldados
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/produtos" className="text-accent-green hover:text-green-400 transition-colors">
                Gradil
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/produtos" className="text-accent-green hover:text-green-400 transition-colors">
                Placas de Concreto
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/servicos" className="text-accent-green hover:text-green-400 transition-colors">
                Serviços
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/sobre" className="text-accent-green hover:text-green-400 transition-colors">
                Sobre Nós
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

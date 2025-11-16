import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/logo.png"
                alt="Ferreira Pré-Moldados"
                className="h-12 w-auto"
              />
              <div>
                <h3 className="text-lg font-bold">Ferreira Pré-Moldados</h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Oferecemos a proteção que você precisa com a qualidade que você merece.
              Especialistas em muros de placas pré-moldadas em Viamão - RS.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-accent-green transition-colors text-sm">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/produtos" className="text-gray-400 hover:text-accent-green transition-colors text-sm">
                  Produtos
                </Link>
              </li>
              <li>
                <Link to="/servicos" className="text-gray-400 hover:text-accent-green transition-colors text-sm">
                  Serviços
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-gray-400 hover:text-accent-green transition-colors text-sm">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-gray-400 hover:text-accent-green transition-colors text-sm">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Rod. Tapir Rocha, 22516<br />
                  Viamão - RS, Brasil
                </span>
              </li>
              <li>
                <a
                  href="tel:+555134342676"
                  className="flex items-center space-x-3 text-gray-400 hover:text-accent-green transition-colors"
                >
                  <Phone className="w-5 h-5 text-accent-green" />
                  <span className="text-sm">(51) 3434-2676</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:ferreirapremoldados22@gmail.com"
                  className="flex items-center space-x-3 text-gray-400 hover:text-accent-green transition-colors"
                >
                  <Mail className="w-5 h-5 text-accent-green" />
                  <span className="text-sm">ferreirapremoldados22@gmail.com</span>
                </a>
              </li>
              <li className="flex items-center space-x-4">
                <a
                  href="https://www.instagram.com/ferreira.premoldados"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-accent-green transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-accent-green" />
                  <span className="text-sm">@ferreira.premoldados</span>
                </a>
              </li>
              <li className="flex items-center space-x-4">
                <a
                  href="https://www.facebook.com/Ferreirapremoldados.RS/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-accent-green transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-accent-green" />
                  <span className="text-sm">Ferreira Pré-Moldados</span>
                </a>
              </li>
              <li className="flex items-center space-x-4">
                <a
                  href="https://www.tiktok.com/@ferreira.premoldados"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-accent-green transition-colors"
                  aria-label="TikTok"
                >
                  <img src="/icon-tiktok.svg" alt="" className="w-5 h-5" />
                  <span className="text-sm">@ferreira.premoldados</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Ferreira Pré-Moldados. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

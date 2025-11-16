import { Phone, Home, Package, Briefcase, Image, Users, MessageSquare } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const location = useLocation();

  const navigation = [
    { name: 'Início', href: '/', icon: Home },
    { name: 'Produtos', href: '/produtos', icon: Package },
    { name: 'Serviços', href: '/servicos', icon: Briefcase },
    { name: 'Galeria', href: '/galeria', icon: Image },
    { name: 'Sobre', href: '/sobre', icon: Users },
    { name: 'Contato', href: '/contato', icon: MessageSquare },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-primary p-2 rounded-xl shadow-lg">
                <img
                  src="/logo.png"
                  alt="Ferreira Pré-Moldados"
                  className="h-12 md:h-14 w-auto"
                />
              </div>
              <div className="block">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary">Ferreira Pré-Moldados</div>
                <div className="text-sm md:text-base text-gray-600 font-medium">Qualidade e Segurança</div>
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm lg:text-base font-medium transition-colors py-2 ${
                    isActive(item.href)
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-gray-700 hover:text-primary'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center space-x-4">
              <a
                href="https://wa.me/555134342676"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">(51) 3434-2676</span>
              </a>
            </div>
          </div>
        </nav>
      </header>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
        <div className="grid grid-cols-6 h-16">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
                  active
                    ? 'text-primary bg-primary-50'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
                <span className="text-[10px] font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

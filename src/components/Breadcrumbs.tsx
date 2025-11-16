import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const pageNames: Record<string, string> = {
  '': 'Início',
  'produtos': 'Produtos',
  'servicos': 'Serviços',
  'galeria': 'Galeria',
  'sobre': 'Sobre Nós',
  'contato': 'Contato'
};

export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  if (pathnames.length === 0) {
    return null;
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://ferreirapremoldados.com.br/"
      },
      ...pathnames.map((path, index) => ({
        "@type": "ListItem",
        "position": index + 2,
        "name": pageNames[path] || path,
        "item": `https://ferreirapremoldados.com.br/${pathnames.slice(0, index + 1).join('/')}`
      }))
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link
                to="/"
                className="flex items-center text-gray-500 hover:text-primary transition-colors"
              >
                <Home className="w-4 h-4" />
              </Link>
            </li>
            {pathnames.map((path, index) => {
              const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
              const isLast = index === pathnames.length - 1;
              const name = pageNames[path] || path;

              return (
                <li key={path} className="flex items-center space-x-2">
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                  {isLast ? (
                    <span className="text-primary font-medium">{name}</span>
                  ) : (
                    <Link
                      to={routeTo}
                      className="text-gray-500 hover:text-primary transition-colors"
                    >
                      {name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}

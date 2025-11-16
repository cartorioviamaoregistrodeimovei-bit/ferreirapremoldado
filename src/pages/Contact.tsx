import { SEO } from '../components/SEO';
import { MapPin, Phone, Mail, Clock, Instagram, Send, Facebook } from 'lucide-react';
import { useState, FormEvent } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const whatsappMessage = `
*Nova Solicitação de Orçamento*

*Nome:* ${formData.name}
*Email:* ${formData.email}
*Telefone:* ${formData.phone}
*Assunto:* ${formData.subject}
*Mensagem:* ${formData.message}
    `.trim();

    const whatsappUrl = `https://wa.me/555134342676?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      <SEO
        title="Contato | Orçamento Grátis de Muro Pré-Moldado"
        description="Solicite orçamento gratuito de muro pré-moldado! Atendimento rápido por WhatsApp, telefone ou email. Atendemos todo RS. Resposta em até 24h!"
        keywords="orçamento muro pré-moldado, orçamento de muro, preço muro pré-moldado, quanto custa muro, valor muro pré-moldado, contato pré-moldados, solicitar orçamento, pedir orçamento, whatsapp pré-moldados, telefone muros, orçamento rápido, orçamento gratuito, orçamento sem compromisso"
        canonicalUrl="https://ferreirapremoldados.com.br/contato"
      />

      <section className="relative bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-contato.jpg')] opacity-30 bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-900/70"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Entre em Contato</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Estamos prontos para atender você e transformar seu projeto em realidade
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <h2 className="text-3xl font-bold text-primary mb-6">
                  Solicite um Orçamento
                </h2>
                <p className="text-gray-600 mb-8">
                  Preencha o formulário abaixo e nossa equipe entrará em contato o mais breve possível
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent transition-colors"
                        placeholder="Seu nome"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent transition-colors"
                        placeholder="(51) 99999-9999"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo de Serviço *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent transition-colors"
                    >
                      <option value="">Selecione uma opção</option>
                      <option value="Muro Residencial">Muro Residencial</option>
                      <option value="Muro Comercial">Muro Comercial</option>
                      <option value="Muro Industrial">Muro Industrial</option>
                      <option value="Propriedade Rural">Propriedade Rural</option>
                      <option value="Galpão Pré-Fabricado">Galpão Pré-Fabricado</option>
                      <option value="Projeto Personalizado">Projeto Personalizado</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Mensagem *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent transition-colors resize-none"
                      placeholder="Conte-nos mais sobre seu projeto..."
                    />
                  </div>

                  {submitStatus === 'success' && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                      Redirecionando para o WhatsApp...
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-accent-green hover:bg-green-600 disabled:bg-gray-400 text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-lg flex items-center justify-center"
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar pelo WhatsApp'}
                    <Send className="ml-2 w-5 h-5" />
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    * Campos obrigatórios
                  </p>
                </form>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Informações de Contato
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-accent-green" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1">Endereço</h4>
                      <p className="text-gray-600">
                        Rod. Tapir Rocha, 22516<br />
                        Viamão - RS, Brasil
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                        <Phone className="w-6 h-6 text-accent-green" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1">Telefone</h4>
                      <a href="tel:+555134342676" className="text-accent-green hover:text-green-600">
                        (51) 3434-2676
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                        <Mail className="w-6 h-6 text-accent-green" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1">E-mail</h4>
                      <a
                        href="mailto:ferreirapremoldados22@gmail.com"
                        className="text-accent-green hover:text-green-600 break-all"
                      >
                        ferreirapremoldados22@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                        <Clock className="w-6 h-6 text-accent-green" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1">Horário</h4>
                      <p className="text-gray-600">
                        Segunda a Sexta: 8h às 18h<br />
                        Sábado: 8h às 12h
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200">
                    <h4 className="font-semibold text-primary mb-4">Redes Sociais</h4>
                    <div className="flex space-x-4">
                      <a
                        href="https://www.instagram.com/ferreira.premoldados"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Instagram"
                      >
                        <Instagram className="w-6 h-6 text-white" />
                      </a>
                      <a
                        href="https://www.facebook.com/Ferreirapremoldados.RS/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Facebook"
                      >
                        <Facebook className="w-6 h-6 text-white" />
                      </a>
                      <a
                        href="https://www.tiktok.com/@ferreira.premoldados"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="TikTok"
                      >
                        <img src="/icon-tiktok.svg" alt="" className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-accent-green to-green-700 rounded-2xl shadow-xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Atendimento Rápido
                </h3>
                <p className="text-primary-50 mb-6">
                  Precisa de uma resposta urgente? Fale conosco pelo WhatsApp!
                </p>
                <a
                  href="https://wa.me/555134342676"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-white text-green-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors text-center"
                >
                  Abrir WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-0">
        <div className="w-full h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3466.3267788907247!2d-50.8122639!3d-30.1165607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9519b1dd61e08bb5%3A0x8e21ee89f415456d!2sRod.%20Tapir%20Rocha%2C%2022516%20-%20%C3%81guas%20Claras%2C%20Viam%C3%A3o%20-%20RS%2C%2094760-000!5e0!3m2!1spt-BR!2sbr!4v1699999999999!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Ferreira Pré-Moldados - Rod. Tapir Rocha, 22516, Viamão - RS"
          />
        </div>
      </section>
    </>
  );
}

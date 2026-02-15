import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, MessageSquareWarning, Wallet, Users, CheckCircle, ArrowRight, BarChart3, Clock, ShieldAlert } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/id/1/1920/1080')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Automatización con alma para <br className="hidden md:block" />
            <span className="text-brand-400">tu atención al cliente</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl">
            Ayudamos a PYMEs a escalar su soporte combinando la eficiencia de la Inteligencia Artificial con la empatía irreemplazable del trato humano.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/contacto" 
              className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white text-lg font-bold rounded-lg shadow-lg hover:shadow-brand-500/30 transition-all transform hover:-translate-y-1"
            >
              Agenda una auditoría gratuita
            </Link>
            <Link 
              to="/servicios" 
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white text-lg font-semibold rounded-lg backdrop-blur-sm border border-white/20 transition-all"
            >
              Descubre cómo funciona
            </Link>
          </div>
        </div>
      </section>

      {/* El Problema (Pain Points) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">¿Tu equipo de soporte está saturado?</h2>
            <p className="mt-4 text-xl text-slate-600">Los desafíos actuales de la atención al cliente en cifras.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-shadow">
              <div className="bg-red-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Picos de Demanda</h3>
              <p className="text-slate-600 leading-relaxed">
                Las empresas enfrentan aumentos repentinos de consultas del <span className="font-bold text-slate-900">200–300%</span>, colapsando los canales tradicionales.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-shadow">
              <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <MessageSquareWarning className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Rechazo a Bots</h3>
              <p className="text-slate-600 leading-relaxed">
                El <span className="font-bold text-slate-900">60%</span> de las personas rechazan los chatbots convencionales debido a experiencias frustrantes y falta de resolución.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Wallet className="text-brand-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Costes Prohibitivos</h3>
              <p className="text-slate-600 leading-relaxed">
                El <span className="font-bold text-slate-900">44%</span> de las PYMEs solo adoptarían soluciones de IA si estas fueran realmente asequibles y fáciles de implementar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestra Solución */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:space-x-12">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <img 
                src="https://picsum.photos/id/3/800/600" 
                alt="Human and AI collaboration" 
                className="rounded-2xl shadow-2xl border-4 border-white"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">
                Tecnología que entiende a las personas
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                En ExperiencIA no creemos en sustituir a tu equipo, sino en potenciarlo. Implementamos sistemas de IA que se encargan de lo repetitivo, aprenden de tu negocio y saben exactamente cuándo derivar a un agente humano.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="text-brand-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-slate-700">Respuestas instantáneas 24/7 con tono humano.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-brand-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-slate-700">Integración fluida con tus herramientas actuales (CRM, Email, Chat).</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-brand-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-slate-700">Escalado automático sin contratar más personal temporal.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Resultados Medibles */}
      <section className="py-20 bg-brand-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">Impacto real en tu negocio</h2>
            <p className="mt-4 text-xl text-brand-100">Resultados comprobados con nuestros clientes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="flex justify-center mb-4 text-brand-400">
                <BarChart3 size={48} />
              </div>
              <div className="text-4xl font-extrabold mb-2">70–75%</div>
              <div className="text-brand-200 font-medium mb-4">Mejora del FCR</div>
              <p className="text-sm text-slate-300">Resolución al primer contacto (antes 50%). Tus clientes obtienen respuestas a la primera.</p>
            </div>

            <div className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="flex justify-center mb-4 text-brand-400">
                <Clock size={48} />
              </div>
              <div className="text-4xl font-extrabold mb-2">+40%</div>
              <div className="text-brand-200 font-medium mb-4">Productividad</div>
              <p className="text-sm text-slate-300">Aumento de eficiencia en el equipo humano al eliminar tareas repetitivas.</p>
            </div>

            <div className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="flex justify-center mb-4 text-brand-400">
                <ShieldAlert size={48} />
              </div>
              <div className="text-4xl font-extrabold mb-2">-50%</div>
              <div className="text-brand-200 font-medium mb-4">Reducción de Errores</div>
              <p className="text-sm text-slate-300">Disminución drástica de errores humanos en gestión de datos y tickets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 sm:text-4xl mb-12">
            ¿Por qué elegir ExperiencIA?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            <div className="flex gap-4">
              <div className="bg-brand-100 p-3 rounded-lg h-fit">
                <Users className="text-brand-700" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Enfoque Híbrido</h3>
                <p className="text-slate-600">No somos una empresa de software genérico. Somos consultores que entienden que la IA debe servir al humano, no reemplazarlo.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-brand-100 p-3 rounded-lg h-fit">
                <TrendingUp className="text-brand-700" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">ROI Acelerado</h3>
                <p className="text-slate-600">Nuestras implementaciones son rápidas y buscan un retorno de inversión en los primeros 3 meses.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-brand-100 p-3 rounded-lg h-fit">
                <CheckCircle className="text-brand-700" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Tecnología Probada</h3>
                <p className="text-slate-600">Utilizamos los LLMs (Modelos de Lenguaje) más avanzados del mercado, ajustados específicamente a tu sector.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-brand-100 p-3 rounded-lg h-fit">
                <ShieldAlert className="text-brand-700" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Seguridad de Datos</h3>
                <p className="text-slate-600">Cumplimiento estricto de normativas de privacidad. Tus datos y los de tus clientes están seguros.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">
            ¿Listo para transformar tu atención al cliente?
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Deja de perder clientes por tiempos de espera largos. Empieza hoy mismo.
          </p>
          <Link 
            to="/contacto"
            className="inline-flex items-center px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white text-lg font-bold rounded-lg shadow-lg transition-all transform hover:-translate-y-1"
          >
            Contáctanos ahora <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
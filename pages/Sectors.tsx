import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, Briefcase, ChevronRight, AlertCircle, Check } from 'lucide-react';

const Sectors: React.FC = () => {
  return (
    <div className="flex flex-col bg-slate-50 min-h-screen">
      
      {/* Intro Section */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Soluciones por Sector</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Cada industria tiene desafíos únicos. Adaptamos nuestros modelos de Inteligencia Artificial para hablar el idioma de tu negocio y resolver tus problemas específicos.
          </p>
        </div>
      </section>

      {/* E-commerce / Retail */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden lg:flex">
            <div className="lg:w-1/3 bg-blue-50 p-10 flex flex-col justify-center border-r border-blue-100">
              <ShoppingBag className="text-brand-600 w-16 h-16 mb-6" />
              <h2 className="text-3xl font-bold text-slate-900 mb-4">E-commerce y Retail</h2>
              <p className="text-slate-700 font-medium">
                La inmediatez es la clave. Convierte visitas en ventas y gestiona la post-venta sin fricción.
              </p>
            </div>
            <div className="lg:w-2/3 p-10">
              <div className="mb-8">
                <h3 className="flex items-center text-lg font-bold text-red-600 mb-4 uppercase tracking-wider">
                  <AlertCircle size={20} className="mr-2" /> Pain Points
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Carritos abandonados por dudas no resueltas.
                  </li>
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Saturación por preguntas "¿Dónde está mi pedido?".
                  </li>
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Gestión compleja de devoluciones y cambios.
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="flex items-center text-lg font-bold text-brand-600 mb-4 uppercase tracking-wider">
                  <Check size={20} className="mr-2" /> Servicios
                </h3>
                <ul className="space-y-2">
                  <li className="text-slate-700">Asistente de compras 24/7 para recomendar productos.</li>
                  <li className="text-slate-700">Automatización de tracking de pedidos integrado con logística.</li>
                  <li className="text-slate-700">Gestión automática de FAQs y políticas de devolución.</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">Resultados Esperados:</h4>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div>
                    <span className="block text-2xl font-bold text-brand-600">-40%</span>
                    <span className="text-sm text-slate-600">Consultas repetitivas</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-brand-600">+15%</span>
                    <span className="text-sm text-slate-600">Conversión en checkout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logística / Transporte */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden lg:flex flex-row-reverse">
            <div className="lg:w-1/3 bg-orange-50 p-10 flex flex-col justify-center border-l border-orange-100">
              <Truck className="text-orange-600 w-16 h-16 mb-6" />
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Logística y Transporte</h2>
              <p className="text-slate-700 font-medium">
                Mantén informados a todos los actores de la cadena de suministro en tiempo real.
              </p>
            </div>
            <div className="lg:w-2/3 p-10">
              <div className="mb-8">
                <h3 className="flex items-center text-lg font-bold text-red-600 mb-4 uppercase tracking-wider">
                  <AlertCircle size={20} className="mr-2" /> Pain Points
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Ansiedad del cliente final por la entrega.
                  </li>
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Falta de coordinación con repartidores en última milla.
                  </li>
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Costes elevados de Call Center para incidencias menores.
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="flex items-center text-lg font-bold text-brand-600 mb-4 uppercase tracking-wider">
                  <Check size={20} className="mr-2" /> Servicios
                </h3>
                <ul className="space-y-2">
                  <li className="text-slate-700">Notificaciones proactivas por WhatsApp/SMS.</li>
                  <li className="text-slate-700">Reprogramación automática de entregas mediante bot conversacional.</li>
                  <li className="text-slate-700">Gestión de incidencias de primer nivel.</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">Resultados Esperados:</h4>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div>
                    <span className="block text-2xl font-bold text-brand-600">-60%</span>
                    <span className="text-sm text-slate-600">Llamadas entrantes</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-brand-600">+25%</span>
                    <span className="text-sm text-slate-600">Entregas exitosas (First Attempt)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Profesionales */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden lg:flex">
            <div className="lg:w-1/3 bg-purple-50 p-10 flex flex-col justify-center border-r border-purple-100">
              <Briefcase className="text-purple-600 w-16 h-16 mb-6" />
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Servicios Profesionales</h2>
              <p className="text-slate-700 font-medium">
                Gestorías, Clínicas, Agencias y Despachos. Automatiza la cita y la documentación previa.
              </p>
            </div>
            <div className="lg:w-2/3 p-10">
              <div className="mb-8">
                <h3 className="flex items-center text-lg font-bold text-red-600 mb-4 uppercase tracking-wider">
                  <AlertCircle size={20} className="mr-2" /> Pain Points
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Tiempo perdido agendando y reagendando citas.
                  </li>
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Recepción de documentación incompleta.
                  </li>
                  <li className="flex items-start text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-2"></span>
                    Clientes frustrados por esperas telefónicas.
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="flex items-center text-lg font-bold text-brand-600 mb-4 uppercase tracking-wider">
                  <Check size={20} className="mr-2" /> Servicios
                </h3>
                <ul className="space-y-2">
                  <li className="text-slate-700">Agenda inteligente sincronizada con calendario.</li>
                  <li className="text-slate-700">Checklist automático de documentos requeridos previo a la cita.</li>
                  <li className="text-slate-700">Triaje inicial de consultas.</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">Resultados Esperados:</h4>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div>
                    <span className="block text-2xl font-bold text-brand-600">-80%</span>
                    <span className="text-sm text-slate-600">Tiempo administrativo</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-brand-600">0%</span>
                    <span className="text-sm text-slate-600">Citas "No-Show" (con recordatorios)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Sectors */}
      <section className="py-16 bg-brand-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">¿Tu sector no está aquí?</h2>
          <p className="text-lg text-brand-100 mb-8">
            La tecnología de ExperiencIA es flexible. Si tu negocio implica interacción frecuente con clientes, podemos ayudarte a optimizarla.
          </p>
          <Link 
            to="/contacto"
            className="inline-flex items-center px-8 py-4 bg-white text-brand-900 text-lg font-bold rounded-lg hover:bg-brand-50 transition-all"
          >
            Solicita una evaluación personalizada <ChevronRight className="ml-2" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Sectors;
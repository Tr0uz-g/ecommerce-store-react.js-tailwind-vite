import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Target, Users, Award, Shield, Truck } from "lucide-react";

export default function AboutUs() {
  const navigate = useNavigate();
  
  // Scroll al inicio cuando se carga la página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-light mb-6 tracking-tight">
              Sobre <span className="font-medium">Jibson</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
              Donde la elegancia se encuentra con la autenticidad. Creemos en la moda 
              como expresión personal y en la calidad como estándar fundamental.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-light text-gray-900">Nuestra Misión</h2>
                  <div className="w-20 h-0.5 bg-gray-900 mt-2"></div>
                </div>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                En <span className="font-medium text-gray-900">Jibson</span>, nos dedicamos a crear 
                prendas que trascienden las tendencias temporales. Cada diseño es concebido 
                con atención al detalle, utilizando materiales excepcionales que garantizan 
                durabilidad y confort incomparables.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Creemos que la verdadera elegancia reside en la simplicidad sofisticada 
                y en la capacidad de una prenda para adaptarse a la individualidad de 
                quien la viste.
              </p>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Nuestra misión"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gray-900 rounded-2xl flex items-center justify-center">
                <span className="text-white text-2xl font-light">J.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-4">Nuestros Valores</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Principios que definen cada aspecto de nuestro trabajo y compromiso con la excelencia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group p-8 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-light text-gray-900 mb-4">Calidad Excepcional</h3>
              <p className="text-gray-600 leading-relaxed">
                Seleccionamos meticulosamente cada material y supervisamos cada proceso 
                de producción para garantizar estándares de calidad superiores.
              </p>
            </div>

            <div className="group p-8 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-100 transition-colors">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-light text-gray-900 mb-4">Sostenibilidad</h3>
              <p className="text-gray-600 leading-relaxed">
                Implementamos prácticas responsables que minimizan nuestro impacto 
                ambiental y promueven un futuro más sostenible para la moda.
              </p>
            </div>

            <div className="group p-8 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-100 transition-colors">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-light text-gray-900 mb-4">Comunidad</h3>
              <p className="text-gray-600 leading-relaxed">
                Construimos relaciones genuinas con nuestros clientes, escuchando 
                sus necesidades y creciendo juntos como comunidad de estilo.
              </p>
            </div>

            <div className="group p-8 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-light text-gray-900 mb-4">Transparencia</h3>
              <p className="text-gray-600 leading-relaxed">
                Operamos con honestidad y claridad en cada proceso, desde la selección 
                de materiales hasta la experiencia de compra final.
              </p>
            </div>

            <div className="group p-8 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-100 transition-colors">
                <Target className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-light text-gray-900 mb-4">Innovación</h3>
              <p className="text-gray-600 leading-relaxed">
                Exploramos constantemente nuevas técnicas y diseños que desafían 
                los límites convencionales de la moda contemporánea.
              </p>
            </div>

            <div className="group p-8 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-100 transition-colors">
                <Truck className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-light text-gray-900 mb-4">Compromiso</h3>
              <p className="text-gray-600 leading-relaxed">
                Garantizamos una experiencia excepcional en cada interacción, 
                desde el primer click hasta la entrega en tu puerta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Nuestra historia"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 bg-white text-gray-900 px-6 py-4 rounded-2xl shadow-2xl">
                <div className="text-3xl font-light">2024</div>
                <div className="text-sm opacity-75">Desde nuestros inicios</div>
              </div>
            </div>
            
            <div className="space-y-8">
              <h2 className="text-4xl font-light">Nuestra Historia</h2>
              <div className="space-y-4 text-gray-300">
                <p className="text-lg leading-relaxed">
                  Jibson nació de una visión simple pero poderosa: crear prendas que 
                  las personas no solo vistan, sino que vivan. Fundada por apasionados 
                  del diseño y la artesanía textil, nuestra marca ha evolucionado 
                  manteniendo siempre nuestro compromiso con la excelencia.
                </p>
                <p className="text-lg leading-relaxed">
                  Cada colección cuenta una historia, cada prenda lleva consigo 
                  el legado de horas de dedicación y el deseo de superar expectativas. 
                  Lo que comenzó como un sueño compartido se ha convertido en un 
                  referente de calidad y estilo distintivo.
                </p>
                <p className="text-lg leading-relaxed">
                  Hoy, continuamos innovando mientras honramos las tradiciones 
                  de la sastrería fina, fusionando lo mejor del arte tradicional 
                  con la sensibilidad contemporánea.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Únete a la Experiencia Jibson
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Descubre la diferencia que hace la atención al detalle, la calidad 
            excepcional y el diseño pensado para durar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/tienda')}
              className="px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors duration-200 font-medium cursor-pointer"
            >
              Explorar Colección
            </button>
            <button 
              onClick={() => navigate('/contacto')}
              className="px-8 py-4 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition-colors duration-200 font-medium cursor-pointer"
            >
              Contactar
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
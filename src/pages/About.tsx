import React from 'react';
import { Users, Target, Star, Award, Clock, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  const values = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Pasión por el Open Source',
      description: 'Creemos firmemente en el poder de las tecnologías libres para transformar negocios y reducir costos de licenciamiento.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Experiencia Comprobada',
      description: 'Más de 20 años trabajando en infraestructura tecnológica nos respaldan en cada proyecto que emprendemos.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Trabajo en Equipo',
      description: 'Nuestro equipo multidisciplinario trabaja de forma coordinada para brindar soluciones integrales.'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Enfoque Profesional',
      description: 'Nos dedicamos a brindar la mejor asesoría en diseño tecnológico y optimización de costos para su empresa.'
    }
  ];

  const stats = [
    { number: '20+', label: 'Años de Experiencia' },
    { number: '500+', label: 'Proyectos Completados' },
    { number: '50+', label: 'Clientes Satisfechos' },
    { number: '24/7', label: 'Soporte Técnico' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative bg-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Equipo profesional en sala de reuniones"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/75" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Sobre <span className="text-blue-300">Nosotros</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Profesionales comprometidos con la excelencia tecnológica y la innovación open source
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Company Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Nuestra Historia
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Somos un grupo de profesionales con <strong className="text-blue-600">más de 20 años de experiencia</strong> en 
                el sector bancario, telecomunicaciones y servicios, con el objetivo de brindar soluciones de calidad, 
                aprovechando al máximo los recursos de nuestros clientes.
              </p>
              <p>
                Nuestra trayectoria nos ha permitido desarrollar una comprensión profunda de las necesidades 
                tecnológicas empresariales y las mejores prácticas para implementar soluciones escalables 
                y económicamente eficientes.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Equipo trabajando con tecnología"
              className="rounded-xl shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-xl" />
          </motion.div>
        </div>

        {/* What Makes Us Different */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Qué nos <span className="text-blue-600">Destaca</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pasión por el open source, trabajo, experiencia y vocación en infraestructura, 
              lo que nos permite llevar a cabo nuestro trabajo en forma profesional, y de este modo 
              brindar la mejor asesoría a su empresa en diseño y costo.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="text-blue-600">{value.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-white mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Números que nos Respaldan
            </h2>
            <p className="text-xl opacity-90">
              Nuestra experiencia se refleja en resultados tangibles
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Team Image - Using Issabel screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Nuestras Soluciones en Acción
          </h2>
          <div className="relative max-w-4xl mx-auto">
            <img
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
              alt="Dashboard Issabel - Sistema de Telefonía IP Open Source"
              className="rounded-2xl shadow-2xl w-full border border-gray-200"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '400px'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent rounded-2xl" />
          </div>
          <p className="text-lg text-gray-600 mt-8 max-w-3xl mx-auto">
            Ejemplo de nuestras implementaciones: Dashboard de Issabel, una de las plataformas 
            de telefonía IP open source que implementamos para empresas que buscan soluciones 
            escalables y económicas.
          </p>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-20"
        >
          <div className="bg-white rounded-xl p-8 shadow-lg max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Listo para conocer más sobre nosotros?
            </h2>
            <p className="text-gray-600 mb-6">
              Conecta con nuestro equipo y descubre cómo podemos ayudarte a 
              transformar tu infraestructura tecnológica.
            </p>
            <Link
              to="/contacto"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 inline-block"
            >
              Contactar al Equipo
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;

import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Code,
  Database,
  Brain,
  Mail,
  Phone,
  Send,
  Linkedin,
  GraduationCap,
  Server,
  Globe,
  Zap,
  Award,
  FileText,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const HomePage = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skills = [
    {
      icon: <Server className="w-12 h-12 text-blue-600" />,
      title: 'Desarrollo Backend',
      description: 'Lógica de servidor y programación orientada a objetos con Java y C++. Fundamentos sólidos de arquitectura de software.',
      technologies: ['Java', 'C++', 'POO', 'Lógica de Servidor', 'SQL Básico']
    },
    {
      icon: <Globe className="w-12 h-12 text-emerald-600" />,
      title: 'Desarrollo Frontend & Web',
      description: 'Maquetado y dinamismo web con HTML5 y JavaScript. Desarrollo de aplicaciones y páginas web con Python.',
      technologies: ['HTML5', 'JavaScript', 'Python', 'Desarrollo Web', 'APIs REST']
    },
    {
      icon: <Brain className="w-12 h-12 text-purple-600" />,
      title: 'IA Aplicada al Desarrollo',
      description: 'Uso estratégico y avanzado de herramientas de Inteligencia Artificial para coding, optimización y desarrollo de software.',
      technologies: ['IA Coding', 'Optimización', 'Automatización', 'Git/GitHub', 'Prompt Engineering']
    }
  ];

  const softSkills = [
    'Liderazgo',
    'Comunicación asertiva',
    'Gestión de activos',
    'Resolución de problemas',
    'Elaboración de reportes',
    'Trabajo en equipo'
  ];

  return (
    <>
      <Helmet>
        <title>Lautaro Montenegro - Portafolio Desarrollador Jr</title>
        <meta name="description" content="Portafolio de Lautaro Montenegro, estudiante avanzado de Ingeniería en Sistemas (4to año) - Desarrollo Web, Backend, IA Applied to Coding" />
      </Helmet>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                Estudiante Avanzado de Ingeniería en Sistemas
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text text-transparent">
                  Lautaro Montenegro
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Desarrollador Web & Software | Python • Java • C++ • JavaScript • IA Applied to Coding
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => scrollToSection('contact')}
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg shadow-lg"
                >
                  Contactar
                  <Send className="ml-2 w-5 h-5" />
                </Button>
                <a
                  href="https://www.linkedin.com/in/lautaro-montenegro-34b5422b6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg shadow-lg"
                  >
                    LinkedIn
                    <Linkedin className="ml-2 w-5 h-5" />
                  </Button>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="Perfil.png"
                  alt="Lautaro Montenegro"
                  className="w-full h-auto object-cover"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500/1e3a5f/06b6d4?text=LM'; }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Acerca de Mí
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto mb-12"></div>

            <div className="space-y-6 text-lg text-gray-700 leading-relaxed text-center md:text-left">
              <p>
                Soy <span className="font-semibold text-blue-600">estudiante avanzado de Ingeniería en Sistemas de Información (4to año)</span> en la
                Universidad Tecnológica Nacional (UTN) con sólida base en desarrollo de software y pasión por la tecnología aplicada a la resolución de problemas reales.
              </p>
              <p>
                Combino formación académica rigurosa con experiencia práctica en atención al cliente, gestión operativa y
                <span className="font-semibold text-blue-600">uso estratégico de herramientas de Inteligencia Artificial</span> para optimizar flujos de desarrollo.
              </p>
              <p>
                Mi stack técnico incluye <span className="font-semibold text-blue-600">Python</span> para desarrollo web y aplicaciones,
                <span className="font-semibold text-blue-600">Java y C++</span> para programación orientada a objetos y lógica de servidor,
                y <span className="font-semibold text-blue-600">HTML5/JavaScript</span> para frontend.
              </p>
              <p>
                Destaco por mi <span className="font-semibold text-blue-600">comunicación asertiva, liderazgo colaborativo y orientación a resultados</span>,
                aportando valor proactivo en entornos dinámicos. Nivel de inglés B2 (Intermedio-Alto).
              </p>
              <p className="font-semibold text-gray-900">
                Busco integrarme a un equipo de desarrollo donde pueda seguir creciendo técnicamente mientras contribuyo con
                soluciones eficientes, mantenibles y centradas en el usuario.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Formación Académica
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto mb-12"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-left"
            >
              <div className="flex items-center gap-4 mb-4">
                <GraduationCap className="w-10 h-10 text-blue-600 bg-blue-100 p-3 rounded-xl" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Ingeniería en Sistemas de Información</h3>
                  <p className="text-blue-600 font-medium">Universidad Tecnológica Nacional (UTN)</p>
                </div>
              </div>
              <p className="text-gray-600">Actualmente cursando 4to año — Mendoza, Argentina</p>
              <span className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">En curso</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-left"
            >
              <div className="flex items-center gap-4 mb-4">
                <GraduationCap className="w-10 h-10 text-emerald-600 bg-emerald-100 p-3 rounded-xl" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Bachiller en Ciencias Naturales</h3>
                  <p className="text-emerald-600 font-medium">Colegio Universidad Juan Agustín Maza</p>
                </div>
              </div>
              <p className="text-gray-600">Completado 2018-2022 — Mendoza, Argentina</p>
              <span className="inline-block mt-3 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">Finalizado</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">
            Certificaciones
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-800 mx-auto mb-12"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-left border-amber-200"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Programación en Python</h3>
                  <p className="text-amber-600 font-medium">Certificado de finalización</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6">Fundamentos de programación, estructuras de datos, POO, módulos y librerías estándar. Aplicación práctica en desarrollo de scripts y automatización.</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">Python</span>
                <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">POO</span>
                <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">Algoritmos</span>
              </div>
              <a
                href="/certificado-python.pdf"
                download="Certificado-Python-Lautaro-Montenegro.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Descargar certificado (PDF)
              </a>
            </motion.div>
            {/* Espacio para futuras certificaciones */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-left border-dashed border-gray-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-400">Próxima certificación</h3>
                  <p className="text-gray-400 font-medium">En progreso...</p>
                </div>
              </div>
              <p className="text-gray-500">Mantené esta sección actualizada agregando nuevos logros a medida que los completes.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Habilidades Técnicas
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto mb-12"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
              >
                <div className="mb-6 flex justify-center">{skill.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{skill.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{skill.description}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {skill.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">{tech}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Skills Section */}
      <section id="soft-skills" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
            Habilidades Blandas
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-purple-800 mx-auto mb-12"></div>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {softSkills.map((skill, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.05 }}
                className="px-5 py-2.5 bg-white text-purple-700 rounded-full text-sm font-medium border border-purple-200 shadow-sm hover:border-purple-400 hover:shadow-md transition-all"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section id="languages" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Idiomas
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto mb-12"></div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-xl mx-auto">
            <div className="flex items-center space-x-4 p-6 bg-blue-50 rounded-2xl border border-blue-100 w-full md:w-auto">
              <Zap className="w-8 h-8 text-blue-600" />
              <div className="text-left">
                <p className="text-xs uppercase font-bold text-blue-600/70">Español</p>
                <p className="text-lg font-bold">Nativo</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 w-full md:w-auto">
              <Globe className="w-8 h-8 text-emerald-600" />
              <div className="text-left">
                <p className="text-xs uppercase font-bold text-emerald-600/70">Inglés</p>
                <p className="text-lg font-bold">B2 Intermedio-Alto</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Experiencia Laboral
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto mb-12"></div>
          <div className="space-y-6 max-w-3xl mx-auto text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Server className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Asesor Comercial &amp; Gestor de Sistemas</h3>
                  <p className="text-blue-600 font-medium">Call Center Movistar — Mendoza, Argentina</p>
                  <p className="text-gray-600 mt-3">Gestión integral de atención al cliente, asesoramiento comercial y administración de sistemas internos (CRM, facturación, provisioning). Optimización de procesos operativos reduciendo tiempos de gestión 15%. Capacitación de nuevos ingresantes y generación de reportes de KPIs.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Code className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Atención al Cliente &amp; Manejo de Caja</h3>
                  <p className="text-emerald-600 font-medium">Minimarket "Entre Nos" — Mendoza, Argentina</p>
                  <p className="text-gray-600 mt-3">Administración de operaciones de caja (apertura/cierre, arqueos, conciliación diaria) con cero discrepancias. Control de stock, reposición y coordinación con proveedores. Fidelización de clientes mediante comunicación empática.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Atención al Cliente &amp; Manejo de Caja</h3>
                  <p className="text-purple-600 font-medium">Minimarket "Alma Morena" — Mendoza, Argentina</p>
                  <p className="text-gray-600 mt-3">Ejecución de ventas, facturación y medios de pago (AFIP). Implementación de mejoras en organización del punto de venta. Colaboración en apertura de nueva sucursal: planificación de layout, capacitación y puesta en marcha de sistemas.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">¿Hablamos?</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-800 mx-auto mb-12"></div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <a href="mailto:lds.lm1101@gmail.com" className="flex items-center space-x-4 p-6 bg-blue-50 rounded-2xl border border-blue-100 hover:bg-blue-600 hover:text-white transition-all group shadow-sm">
              <Mail className="w-8 h-8 text-blue-600 group-hover:text-white" />
              <div className="text-left">
                <p className="text-xs uppercase font-bold text-blue-600/70 group-hover:text-white/70">Email</p>
                <p className="text-lg font-bold">lds.lm1101@gmail.com</p>
              </div>
            </a>
            <a href="tel:+542615441401" className="flex items-center space-x-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-gray-900 hover:text-white transition-all group shadow-sm">
              <Phone className="w-8 h-8 text-gray-600 group-hover:text-white" />
              <div className="text-left">
                <p className="text-xs uppercase font-bold text-gray-400 group-hover:text-white/70">Teléfono</p>
                <p className="text-lg font-bold">+54 261 544 1401</p>
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/lautaro-montenegro-34b5422b6"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all group shadow-sm"
            >
              <Linkedin className="w-8 h-8 text-gray-600 group-hover:text-white" />
              <div className="text-left">
                <p className="text-xs uppercase font-bold text-gray-400 group-hover:text-white/70">LinkedIn</p>
                <p className="text-lg font-bold">lautaro-montenegro-34b5422b6</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes blob { 0% { transform: translate(0,0) scale(1); } 33% { transform: translate(30px,-50px) scale(1.1); } 66% { transform: translate(-20px,20px) scale(0.9); } 100% { transform: translate(0,0) scale(1); } }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </>
  );
};

export default HomePage;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Sparkles, 
  Lightbulb, 
  Mail, 
  Linkedin, 
  Phone, 
  ChevronRight, 
  ExternalLink, 
  Download,
  Menu,
  X,
  MapPin,
  Calendar,
  Award,
  Users
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Mi historia', href: '#story' },
    { name: 'Mi CV', href: '#cv' },
    { name: 'Proyectos', href: '#portfolio' },
    { name: 'Contacto', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className={`text-2xl font-bold tracking-tighter ${scrolled ? 'text-midnight' : 'text-midnight'}`}>
          BLANCA<span className="text-coral">CASTRO</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-medium hover:text-coral transition-colors text-midnight"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-midnight" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-midnight hover:text-coral"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-midnight/5 -skew-x-12 translate-x-1/4 z-0" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-midnight leading-tight mb-6">
            Transformando ideas en experiencias memorables. Coordinación, innovación y eventos únicos.
          </h1>
          <p className="text-xl text-dark-gray/80 mb-8 max-w-lg">
            Especialista en el sector MICE.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#story" className="bg-midnight text-white px-8 py-4 rounded-full font-bold hover:bg-midnight/90 transition-all shadow-lg hover:shadow-midnight/20">
              Mi historia
            </a>
            <a href="#portfolio" className="border-2 border-midnight text-midnight px-8 py-4 rounded-full font-bold hover:bg-midnight hover:text-white transition-all">
              Proyectos
            </a>
          </div>
          <div className="mt-8 flex gap-4">
             <a href="#cv" className="text-midnight font-semibold flex items-center gap-2 hover:text-coral transition-colors">
               Mi CV <ChevronRight size={18} />
             </a>
             <a href="#contact" className="text-midnight font-semibold flex items-center gap-2 hover:text-coral transition-colors">
               Contacto <ChevronRight size={18} />
             </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://picsum.photos/seed/blanca/800/800" 
              alt="Blanca Castro" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Badge */}
          <div className="absolute -bottom-6 -left-6 bg-coral text-white p-6 rounded-2xl shadow-xl">
            <p className="text-sm font-bold uppercase tracking-widest">Desde 1993</p>
            <p className="text-lg">Valiente & Dinámica</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Story = () => {
  const [selectedImg, setSelectedImg] = useState<number | null>(null);
  const africaPhotos = [
    { id: 1, url: 'https://picsum.photos/seed/africa1/600/400', title: 'Comunidad' },
    { id: 2, url: 'https://picsum.photos/seed/africa2/600/400', title: 'Trabajo en equipo' },
    { id: 3, url: 'https://picsum.photos/seed/africa3/600/400', title: 'Resiliencia' },
    { id: 4, url: 'https://picsum.photos/seed/africa4/600/400', title: 'Impacto' },
  ];

  return (
    <section id="story" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-midnight mb-6">
              Yo, desde 1993: <span className="text-coral">valiente, dinámica e inquieta</span>
            </h2>
            <div className="space-y-6 text-lg text-dark-gray leading-relaxed">
              <p className="font-bold text-midnight text-xl italic">
                ¿Qué destacaría de mi vida?
              </p>
              <p>
                Sin duda, mi cambio profesional: de la docencia a la organización de eventos. 
                Una transición impulsada por la pasión de crear momentos que perduren.
              </p>
              <p className="bg-midnight/5 p-6 rounded-2xl border-l-4 border-coral italic">
                “Si hay algo que considero mi mayor regalo, ha sido cumplir uno de mis sueños desde pequeña: vivir la experiencia como voluntaria en África, concretamente en el poblado de Benga, Malawi. Lo que empezó como un viaje sin billete de vuelta se convirtió en seis meses viviendo en una de las tierras más auténticas que he conocido. Sumergirme en su cultura y colaborar en distintos proyectos me confirmó mi resiliencia, que el trabajo en equipo multiplica objetivos y la importancia de convertir ideas en acciones que realmente generan un impacto.”
              </p>
              <div className="flex gap-6 pt-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-midnight/10 rounded-full flex items-center justify-center text-midnight mb-2">
                    <Globe size={24} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-tighter">Mundo</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-midnight/10 rounded-full flex items-center justify-center text-midnight mb-2">
                    <Sparkles size={24} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-tighter">Magia</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-midnight/10 rounded-full flex items-center justify-center text-midnight mb-2">
                    <Lightbulb size={24} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-tighter">Ideas</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {africaPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl aspect-[4/3]"
                onClick={() => setSelectedImg(idx)}
              >
                <img 
                  src={photo.url} 
                  alt={photo.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-midnight/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-bold">{photo.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-midnight/95 flex items-center justify-center p-6"
            onClick={() => setSelectedImg(null)}
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="max-w-4xl w-full relative"
              onClick={e => e.stopPropagation()}
            >
              <button 
                className="absolute -top-12 right-0 text-white hover:text-coral transition-colors"
                onClick={() => setSelectedImg(null)}
              >
                <X size={32} />
              </button>
              <img 
                src={africaPhotos[selectedImg].url} 
                alt="Africa" 
                className="w-full rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <p className="text-white text-center mt-4 text-xl font-bold">{africaPhotos[selectedImg].title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const CV = () => {
  const skills = [
    'Capacidad de resolución',
    'Comunicación asertiva',
    'Creatividad',
    'Responsabilidad',
    'Organización',
    'Proactividad',
  ];

  return (
    <section id="cv" className="py-24 bg-midnight/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-midnight mb-4">Trayectoria & Competencias</h2>
          <div className="w-20 h-1 bg-coral mx-auto rounded-full" />
        </div>

        <div className="space-y-16">
          {/* 1. Formación Académica */}
          <div>
            <h3 className="text-2xl font-bold text-midnight mb-8 flex items-center gap-3 justify-center">
              <Award className="text-coral" /> Formación Académica
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Máster en Organización de Congresos y Eventos (MOCE)', school: 'Cámara de Comercio de Sevilla', status: 'En curso', highlight: true },
                { title: 'Máster en Tecnología Educativa y Competencias Digitales', school: 'UNIR', status: null },
                { title: 'Grado en Educación Infantil', school: 'Universidad CEU San Pablo', status: null },
              ].map((edu, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`p-8 rounded-3xl shadow-sm border ${edu.highlight ? 'bg-midnight text-white border-coral ring-2 ring-coral/20' : 'bg-white border-midnight/5 text-midnight'}`}
                >
                  <h4 className={`font-bold text-lg mb-2 ${edu.highlight ? 'text-coral' : 'text-midnight'}`}>{edu.title}</h4>
                  <p className={`text-sm mb-4 ${edu.highlight ? 'text-white/70' : 'text-dark-gray/60'}`}>{edu.school}</p>
                  {edu.status && (
                    <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full uppercase ${edu.highlight ? 'bg-coral text-white' : 'bg-midnight/5 text-midnight'}`}>
                      {edu.status}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* 2. Competencias */}
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-midnight/5">
            <h3 className="text-2xl font-bold text-midnight mb-8 text-center">Competencias Clave</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {skills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05, backgroundColor: '#FF6F61', color: '#fff' }}
                  className="px-6 py-3 bg-midnight/5 text-midnight rounded-full font-bold text-sm transition-all cursor-default border border-midnight/10"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
            <p className="mt-10 text-center text-lg italic text-dark-gray/70 max-w-2xl mx-auto">
              "Poseo gran capacidad de superación y de enfrentarme a nuevos retos, ya que ha sido una constante en las distintas experiencias de mi vida."
            </p>
          </div>

          {/* 3. Experiencia Profesional */}
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h3 className="text-2xl font-bold text-midnight mb-8 flex items-center gap-3">
                  <Calendar className="text-coral" /> Experiencia Profesional
                </h3>
                <div className="space-y-10 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-midnight/10">
                  {[
                    {
                      company: 'RRA Consultoría',
                      role: 'Apoyo en organización de iniciativas y eventos',
                      period: 'Diciembre 2024 – Actualidad',
                      tasks: [
                        'Acompañamiento a proyectos del tercer sector.',
                        'Apoyo en la organización de iniciativas y eventos.',
                        'Colaboración en acciones de comunicación y marketing.',
                        'Coordinación y seguimiento de proyectos.',
                        'Gestión y relación con diferentes interlocutores.'
                      ]
                    },
                    {
                      company: 'Centro Infantil Patín Castilleja',
                      role: 'Directora',
                      period: 'Agosto 2023 – Agosto 2024',
                      tasks: [
                        'Coordinación de equipo y organización interna del centro.',
                        'Fomentar la innovación e implementar estrategias actuales.',
                        'Gestión administrativa y comunicación con familias e instituciones.'
                      ]
                    },
                    {
                      company: 'Centro Infantil La Estrella',
                      role: 'Coordinadora',
                      period: 'Marzo 2022 – Agosto 2023',
                      tasks: [
                        'Organización y coordinación de actividades.',
                        'Comunicación familia-escuela.',
                        'Apoyo en gestión interna del centro.'
                      ]
                    },
                    {
                      company: 'Diversos centros educativos',
                      role: 'Docente y tutora',
                      period: '2018 – 2022',
                      tasks: [
                        'Experiencia en organización, planificación y trabajo en equipo en distintos entornos educativos.'
                      ]
                    }
                  ].map((exp, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="pl-10 relative"
                    >
                      <div className="absolute left-0 top-1.5 w-6 h-6 bg-white border-4 border-coral rounded-full z-10" />
                      <span className="text-sm font-bold text-coral uppercase tracking-wider">{exp.period}</span>
                      <h4 className="text-xl font-bold text-midnight mt-1">{exp.company}</h4>
                      <p className="font-semibold text-midnight/70 mb-3">{exp.role}</p>
                      <ul className="space-y-2">
                        {exp.tasks.map((task, tIdx) => (
                          <li key={tIdx} className="text-dark-gray/80 text-sm flex gap-2">
                            <span className="text-coral">•</span> {task}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Experiencia Adicional */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-midnight/5"
              >
                <h3 className="text-xl font-bold text-midnight mb-4 flex items-center gap-3">
                  <Sparkles className="text-coral" size={20} /> Experiencia adicional
                </h3>
                <p className="text-dark-gray/80 leading-relaxed">
                  Atención al público y soporte logístico en eventos y hostelería (azafata/camarera) durante estudios universitarios, reforzando competencias de coordinación, gestión bajo presión y trato al cliente.
                </p>
              </motion.div>
            </div>

            <div className="space-y-8">
              <div className="bg-midnight text-white p-8 rounded-3xl shadow-xl">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Globe size={24} className="text-coral" /> Idiomas
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold">Inglés</span>
                    <span className="bg-coral px-3 py-1 rounded-full text-xs font-bold">B2 - Trinity College</span>
                  </div>
                  <p className="text-sm text-white/70">Experiencia internacional en Irlanda, facilitando comunicación en entornos multiculturales.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: 'Frozen Food Market – III edición',
      category: 'Evento Masivo',
      desc: 'Coordinación integral del evento con más de 2000 asistentes. Gestión de stands y logística operativa.',
      img: 'https://picsum.photos/seed/event1/800/600',
      stats: '+2000 asistentes'
    },
    {
      title: 'Hub 360 – Summit de innovación',
      category: 'Corporativo / Tech',
      desc: 'Organización y soporte logístico para líderes del sector, demostrando innovación en la ejecución.',
      img: 'https://picsum.photos/seed/event2/800/600',
      stats: 'Networking & Tech'
    },
    {
      title: 'Frozen Connect',
      category: 'Marketing & Ventas',
      desc: 'Evento especializado para equipos comerciales, coordinación de workshops y dinámicas de equipo.',
      img: 'https://picsum.photos/seed/event3/800/600',
      stats: 'Workshops'
    },
    {
      title: 'Talleres Interactivos',
      category: 'Educativo / Social',
      desc: 'Organización y supervisión de actividades para niños y familias, uniendo mi pasado docente con la gestión.',
      img: 'https://picsum.photos/seed/event4/800/600',
      stats: 'Familiar'
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-bold text-midnight mb-4">Portfolio de Proyectos</h2>
            <p className="text-dark-gray/70 max-w-xl">Una selección de experiencias donde la estrategia y la creatividad se encuentran para crear impacto.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-midnight font-bold">
              <Users size={20} className="text-coral" />
              <span>5+ Eventos</span>
            </div>
            <div className="flex items-center gap-2 text-midnight font-bold">
              <Award size={20} className="text-coral" />
              <span>Innovación</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-midnight/5"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-midnight uppercase tracking-wider">
                  {project.category}
                </div>
                <div className="absolute bottom-4 right-4 bg-coral text-white px-4 py-1 rounded-full text-xs font-bold">
                  {project.stats}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-midnight mb-3">{project.title}</h3>
                <p className="text-dark-gray/70 mb-6 leading-relaxed">{project.desc}</p>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 text-midnight font-bold hover:text-coral transition-colors">
                    Ver video <ExternalLink size={16} />
                  </button>
                  <button className="flex items-center gap-2 text-midnight font-bold hover:text-coral transition-colors">
                    Detalles <Download size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-midnight scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">¿Hablamos de tu <span className="text-coral">próximo evento?</span></h2>
            <p className="text-white/70 text-lg mb-12">
              Estoy lista para aportar mi energía, organización y visión estratégica a tu equipo. ¡Conectemos!
            </p>
            
            <div className="space-y-8">
              <a href="mailto:bcvillalba@gmail.com" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-coral group-hover:bg-coral group-hover:text-white transition-all">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase font-bold tracking-widest">Email</p>
                  <p className="text-xl font-bold">bcvillalba@gmail.com</p>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/blancacv-eventos/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-coral group-hover:bg-coral group-hover:text-white transition-all">
                  <Linkedin size={28} />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase font-bold tracking-widest">LinkedIn</p>
                  <p className="text-xl font-bold break-all">linkedin.com/in/blancacv-eventos/</p>
                </div>
              </a>
              <a href="tel:+34611491011" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-coral group-hover:bg-coral group-hover:text-white transition-all">
                  <Phone size={28} />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase font-bold tracking-widest">Teléfono</p>
                  <p className="text-xl font-bold">+34 611 49 10 11</p>
                </div>
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-white/50 uppercase font-bold tracking-widest mb-4">Descarga mi CV</p>
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  alert('El archivo PDF se abrirá en una nueva pestaña. Asegúrate de tener el archivo CV_Blanca_Castro.pdf en la carpeta pública.');
                }}
                className="inline-flex items-center gap-3 bg-coral text-white px-8 py-4 rounded-2xl font-bold hover:bg-coral/90 transition-all shadow-lg hover:shadow-coral/20"
              >
                <Download size={20} /> Descargar PDF
              </a>
            </div>

            <div className="mt-16 p-6 bg-white rounded-2xl inline-block">
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 bg-midnight flex items-center justify-center rounded-lg">
                  {/* Mock QR Code */}
                  <div className="grid grid-cols-4 gap-1">
                    {[...Array(16)].map((_, i) => (
                      <div key={i} className={`w-4 h-4 ${Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'}`} />
                    ))}
                  </div>
                </div>
                <div className="text-midnight">
                  <p className="font-bold">Escanea mi web</p>
                  <p className="text-xs text-dark-gray/60">Acceso directo al portfolio</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[2.5rem] shadow-2xl"
          >
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-midnight mb-2">Nombre completo</label>
                <input 
                  type="text" 
                  className="w-full px-6 py-4 bg-midnight/5 border-none rounded-2xl focus:ring-2 focus:ring-coral transition-all outline-none"
                  placeholder="Tu nombre..."
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-midnight mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-6 py-4 bg-midnight/5 border-none rounded-2xl focus:ring-2 focus:ring-coral transition-all outline-none"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-midnight mb-2">Mensaje</label>
                <textarea 
                  rows={4}
                  className="w-full px-6 py-4 bg-midnight/5 border-none rounded-2xl focus:ring-2 focus:ring-coral transition-all outline-none resize-none"
                  placeholder="¿En qué puedo ayudarte?"
                ></textarea>
              </div>
              <button className="w-full bg-coral text-white py-5 rounded-2xl font-bold text-lg hover:bg-coral/90 transition-all shadow-lg hover:shadow-coral/20">
                Enviar mensaje
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-white border-t border-midnight/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-dark-gray/60 text-sm font-medium">
          © 2026 Blanca Castro. Todos los derechos reservados.
        </p>
        <div className="flex gap-8">
          <a href="#home" className="text-sm font-bold text-midnight hover:text-coral transition-colors">Inicio</a>
          <a href="#story" className="text-sm font-bold text-midnight hover:text-coral transition-colors">Historia</a>
          <a href="#cv" className="text-sm font-bold text-midnight hover:text-coral transition-colors">CV</a>
          <a href="#portfolio" className="text-sm font-bold text-midnight hover:text-coral transition-colors">Proyectos</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="antialiased selection:bg-coral selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <CV />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import glassesLogo from '../assets/glasses-logo.webp';
import unitateOftalmologica from '../assets/cabinet/unitate-oftalmologica-biomicroscop-foropter-topcon.webp';
import unitateOftalmologica640 from '../assets/cabinet/unitate-oftalmologica-biomicroscop-foropter-topcon-640w.webp';
import plusoptixPediatric from '../assets/cabinet/plusoptix-autorefractometru-pediatric.webp';
import plusoptixPediatric640 from '../assets/cabinet/plusoptix-autorefractometru-pediatric-640w.webp';
import plusoptixProfil from '../assets/cabinet/plusoptix-autorefractometru-pediatric-profil.webp';
import plusoptixProfil640 from '../assets/cabinet/plusoptix-autorefractometru-pediatric-profil-640w.webp';
import plusoptixEcran from '../assets/cabinet/plusoptix-autorefractometru-pediatric-ecran.webp';
import plusoptixEcran640 from '../assets/cabinet/plusoptix-autorefractometru-pediatric-ecran-640w.webp';
import topconMyahFata from '../assets/cabinet/topcon-myah-biometru-topograf-cornean-fata.webp';
import topconMyahFata640 from '../assets/cabinet/topcon-myah-biometru-topograf-cornean-fata-640w.webp';
import topconMyahLateral from '../assets/cabinet/topcon-myah-biometru-topograf-cornean-lateral.webp';
import topconMyahLateral640 from '../assets/cabinet/topcon-myah-biometru-topograf-cornean-lateral-640w.webp';
import topconMyahScreen from '../assets/cabinet/topcon-myah-ecran-diagnostic-cornean.webp';
import topconMyahScreen640 from '../assets/cabinet/topcon-myah-ecran-diagnostic-cornean-640w.webp';
import cabinetAnsamblu from '../assets/cabinet/cabinet-oftalmologic-beta-optic-ansamblu.webp';
import cabinetAnsamblu640 from '../assets/cabinet/cabinet-oftalmologic-beta-optic-ansamblu-640w.webp';
import biomicroscopTopcon from '../assets/cabinet/biomicroscop-topcon-tonometru-pahimetru.webp';
import biomicroscopTopcon640 from '../assets/cabinet/biomicroscop-topcon-tonometru-pahimetru-640w.webp';
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Send,
  Stethoscope,
  Clock,
  Phone,
  X,
} from 'lucide-react';
import { DOCTORS_DATA } from '../data/doctorsData';
import { MobileCarouselGrid } from './CardCarousel';

const WHATSAPP_NUMBER = '40721316224';

const CABINET_EQUIPMENT_PHOTOS = [
  // Rândul 1: Ansamblu cabinet + Biomicroscop + Unitate oftalmologică
  {
    id: 'cabinet-oftalmologic-beta-optic-ansamblu',
    src: cabinetAnsamblu,
    srcSet: `${cabinetAnsamblu640} 640w, ${cabinetAnsamblu} 1280w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 1280,
    height: 960,
    alt: 'Cabinet oftalmologic Beta Optic Timișoara — vedere de ansamblu cu unitate Topcon',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-center',
  },
  {
    id: 'biomicroscop-topcon-tonometru-pahimetru',
    src: biomicroscopTopcon,
    srcSet: `${biomicroscopTopcon640} 640w, ${biomicroscopTopcon} 960w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 960,
    height: 1280,
    alt: 'Biomicroscop oftalmologic cu lampă cu fantă și tonometru Topcon TRK-2P — Beta Optic Timișoara',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-center',
  },
  {
    id: 'unitate-oftalmologica-biomicroscop-foropter-topcon',
    src: unitateOftalmologica,
    srcSet: `${unitateOftalmologica640} 640w, ${unitateOftalmologica} 1280w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 1280,
    height: 960,
    alt: 'Unitate oftalmologică cu foropter, biomicroscop și autorefractometru Topcon — Beta Optic Timișoara',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-center',
  },
  // Rândul 2: Topcon MYAH (față, lateral, ecran)
  {
    id: 'topcon-myah-biometru-topograf-cornean-lateral',
    src: topconMyahLateral,
    srcSet: `${topconMyahLateral640} 640w, ${topconMyahLateral} 1280w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 1280,
    height: 960,
    alt: 'Biometru optic și topograf cornean Topcon MYAH (vedere laterală) — Beta Optic Timișoara',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-center',
  },

  {
    id: 'topcon-myah-biometru-topograf-cornean-fata',
    src: topconMyahFata,
    srcSet: `${topconMyahFata640} 640w, ${topconMyahFata} 960w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 960,
    height: 1280,
    alt: 'Biometru optic și topograf cornean Topcon MYAH (vedere din față) — Beta Optic Timișoara',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-[50%_78%]',
  },

  {
    id: 'topcon-myah-ecran-diagnostic-cornean',
    src: topconMyahScreen,
    srcSet: `${topconMyahScreen640} 640w, ${topconMyahScreen} 1280w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 1280,
    height: 960,
    alt: 'Ecran diagnostic topograf cornean și biometru Topcon MYAH — Beta Optic Timișoara',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-center',
  },
  // Rândul 3: Plusoptix pediatric (față, profil, ecran)
  {
    id: 'plusoptix-autorefractometru-pediatric',
    src: plusoptixPediatric,
    srcSet: `${plusoptixPediatric640} 640w, ${plusoptixPediatric} 1280w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 1280,
    height: 960,
    alt: 'Autorefractometru pediatric Plusoptix (vedere din față) și optotip digital — Beta Optic Timișoara',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-center',
  },
  {
    id: 'plusoptix-autorefractometru-pediatric-profil',
    src: plusoptixProfil,
    srcSet: `${plusoptixProfil640} 640w, ${plusoptixProfil} 1280w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 1280,
    height: 960,
    alt: 'Autorefractometru pediatric Plusoptix (vedere din profil) — Beta Optic Timișoara',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-center',
  },
  {
    id: 'plusoptix-autorefractometru-pediatric-ecran',
    src: plusoptixEcran,
    srcSet: `${plusoptixEcran640} 640w, ${plusoptixEcran} 1280w`,
    sizes: '(max-width: 767px) 360px, 480px',
    width: 1280,
    height: 960,
    alt: 'Ecran diagnostic autorefractometru pediatric Plusoptix — Beta Optic Timișoara',
    gridClass: 'aspect-[4/3]',
    imgPosition: 'object-center',
  },
];

export default function DoctorsPage({ onBack }) {
  const [selectedDoctorForModal, setSelectedDoctorForModal] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientDate, setPatientDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!lightboxImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxImage]);

  const closeBookingModal = () => {
    setSelectedDoctorForModal(null);
    setBookingSuccess(false);
  };

  // Close the booking modal with the Escape key and lock body scroll while open
  useEffect(() => {
    if (!selectedDoctorForModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeBookingModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDoctorForModal]);

  // Appointment submission via WhatsApp
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const name = patientName.trim().slice(0, 100);
    const phone = patientPhone.trim().slice(0, 30);
    if (!name || !phone) return;

    const lines = [
      `Bună ziua! Aș dori o programare la ${selectedDoctorForModal.name} (Beta Optic).`,
      `Nume: ${name}`,
      `Telefon: ${phone}`,
    ];
    if (patientDate) lines.push(`Ziua preferată: ${patientDate}`);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setBookingSuccess(true);
    setTimeout(() => {
      closeBookingModal();
      setPatientName('');
      setPatientPhone('');
      setPatientDate('');
    }, 4000);
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF8F5] text-[#172554] selection:bg-[#172554] selection:text-[#FAF8F5] font-sans antialiased overflow-x-hidden">
      
      <main>
      {/* Top Branding Header & Hero Section (matches main page HeroSection & OutletPage) */}
      <section className="w-full relative overflow-hidden bg-gradient-to-b from-[#F4EFE6]/60 to-[#FAF8F5]">
        <header className="relative z-30 w-full pt-5 sm:pt-10 px-4 sm:px-8 lg:px-16 flex flex-col lg:flex-row lg:flex-nowrap items-start justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-start gap-3.5"
          >
            <a
              href="/"
              aria-label="Beta Optic Timișoara — Pagina Principală"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  if (onBack) onBack();
                }
              }}
              className="w-14 h-14 rounded-full border border-[#172554]/30 flex items-center justify-center bg-[#FAF8F5]/75 backdrop-blur-md p-2 shrink-0 mt-1 shadow-xs hover:border-[#C5A059] transition-colors cursor-pointer"
            >
              <img
                src={glassesLogo}
                alt="Sigla Beta Optic Timișoara"
                width="48"
                height="34"
                className="w-full h-full object-contain"
              />
            </a>
            <div>
              <a
                href="/"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    if (onBack) onBack();
                  }
                }}
                className="font-[Arial] text-3xl sm:text-4xl font-black tracking-widest text-[#172554] uppercase block leading-tight whitespace-nowrap hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                BETA OPTIC<sup className="text-base sm:text-lg font-bold align-super ml-0.5">®</sup>
              </a>
              <span className="block text-sm sm:text-base tracking-[0.18em] text-[#172554] uppercase font-extrabold mt-0.5 leading-snug">
                Strada Lucian Blaga nr. 7, Timișoara <br />
                <a
                  href="tel:+40721316224"
                  aria-label="Sună la Beta Optic: 0721 316 224"
                  className="inline-block hover:text-[#C5A059] underline-offset-4 hover:underline transition-colors"
                >
                  0721 316 224
                </a>
              </span>
              <span className="block text-sm sm:text-sm tracking-[0.18em] text-[#172554] uppercase font-extrabold my-4 sm:my-5 leading-snug">
                Optică Medicală - Consult Oftalmologic
              </span>
              <ul className="space-y-1.5 text-[11px] sm:text-xs tracking-[0.15em] text-[#172554] uppercase font-bold">
                <li className="flex items-center gap-1.5">
                  <span className="text-[#C5A059] font-black">—</span>
                  <span>Lentile personalizate progresive</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="text-[#C5A059] font-black">—</span>
                  <span>Atelier propriu de montaj lentile</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="text-[#C5A059] font-black">—</span>
                  <span>Colecții ample de rame premium, de nișă și clasice</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <nav aria-label="Navigare Medici" className="relative flex items-center lg:justify-end w-full lg:w-auto lg:shrink-0 lg:ml-auto">
            <motion.a
              href="/"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  if (onBack) onBack();
                }
              }}
              className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-2.5 min-h-[44px] md:min-h-0 rounded-full bg-[#FAF8F5]/85 hover:bg-[#172554] border border-[#172554]/20 hover:border-[#172554] backdrop-blur-md text-[#172554] hover:text-[#FAF8F5] transition-all duration-300 shadow-sm cursor-pointer group whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 text-[#C5A059] group-hover:-translate-x-1 transition-transform shrink-0" />
              <span className="text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-bold">
                Pagina Principală
              </span>
            </motion.a>
          </nav>
        </header>

        {/* Hero Section of Doctors Page */}
        <div className="pt-8 pb-5 sm:pt-10 sm:pb-7 px-4 sm:px-6 md:px-16 w-full relative">
        <div className="max-w-5xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-[#172554] text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest mb-4 sm:mb-5"
          >
            <Stethoscope className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
            <span>Consult Oftalmologic - Optometrie</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="serif-title text-2xl sm:text-4xl md:text-5xl font-bold text-[#172554] leading-tight mb-4 sm:mb-5"
          >
            Medici Colaboratori Beta Optic
          </motion.h1>

          {/* Key Value Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs font-bold text-[#172554]/90"
          >
            <div className="px-3.5 sm:px-4 py-2 rounded-full bg-[#FAF8F5] border border-[#172554]/15 flex items-center gap-2 shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>Aparatură de Diagnostic Avansat</span>
            </div>
          </motion.div>

        </div>
        </div>
      </section>

      {/* Main Doctors Cards Grid Section (fără poze pe carduri — doar nume, titlu și program) */}
      <section className="pt-4 pb-8 sm:pt-6 sm:pb-10 px-4 sm:px-6 md:px-16 w-full max-w-7xl mx-auto">
        <MobileCarouselGrid
          desktopClassName="md:grid md:grid-cols-2 max-w-3xl mx-auto md:gap-6"
          label="Medici oftalmologi colaboratori Beta Optic"
        >
          {DOCTORS_DATA.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              id={doctor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-3xl bg-[#F4EFE6] border border-[#E5DEC9] p-6 sm:p-8 shadow-xs hover:shadow-md hover:border-[#172554]/30 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <h2 className="serif-title text-2xl sm:text-3xl font-bold text-[#172554] leading-snug">
                  {doctor.name}
                </h2>

                <span className="text-[11px] uppercase tracking-widest font-bold text-[#8A6928] lg:text-[#C5A059] block mt-1.5">
                  {doctor.title}
                </span>
              </div>

              {/* Program consultații (editabil din src/data/doctorsData.js) */}
              {doctor.schedule && (
                <div className="pt-4 mt-5 border-t border-[#172554]/10 flex items-start gap-2.5 text-xs sm:text-sm text-[#172554]/80">
                  <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 min-w-0">
                    <span className="block text-[10px] uppercase tracking-widest font-bold text-[#172554]/60">
                      Program consultații
                    </span>
                    <div className="grid grid-cols-[auto_auto_1fr] gap-x-1.5 gap-y-1 tabular-nums">
                      {(Array.isArray(doctor.schedule) ? doctor.schedule : [doctor.schedule]).map((line, i) => {
                        const colonIdx = typeof line === 'string' ? line.indexOf(':') : -1;
                        if (colonIdx !== -1) {
                          return (
                            <React.Fragment key={i}>
                              <span className="font-bold text-[#172554] whitespace-nowrap">
                                {line.slice(0, colonIdx).trim()}
                              </span>
                              <span className="font-bold text-[#172554]" aria-hidden="true">:</span>
                              <span className="font-bold text-[#172554]">
                                {line.slice(colonIdx + 1).trim()}
                              </span>
                            </React.Fragment>
                          );
                        }
                        return (
                          <span key={i} className="col-span-3 font-bold text-[#172554]">
                            {line}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Booking CTA Button (comentat) */}
              {/*
              <div className="pt-4 mt-4 border-t border-[#172554]/10">
                <button
                  onClick={() => setSelectedDoctorForModal(doctor)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#172554] text-[#FAF8F5] text-xs font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#172554] transition-all duration-300 shadow-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Programează Consult</span>
                </button>
              </div>
              */}
            </motion.div>
          ))}
        </MobileCarouselGrid>

        <div className="mt-6 sm:mt-8 flex justify-center">
          <a
            href="tel:+40721316224"
            aria-label="Sună pentru programări la Beta Optic: 0721 316 224"
            className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 min-h-[44px] rounded-full bg-[#172554] text-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#172554] text-xs sm:text-sm font-bold tracking-wider shadow-md transition-all duration-300 group"
          >
            <Phone className="w-4 h-4 text-[#C5A059] group-hover:text-[#172554] transition-colors shrink-0" aria-hidden="true" />
            <span>Programări : 0721 316 224</span>
          </a>
        </div>
      </section>

      {/* Galerie Foto Aparatură Oftalmologică (fără text suprapus) */}
      <section
        aria-label="Aparatură oftalmologică Beta Optic Timișoara"
        className="pt-4 pb-14 sm:pt-6 sm:pb-20 px-4 sm:px-6 md:px-16 w-full max-w-6xl mx-auto"
      >
        <MobileCarouselGrid
          desktopClassName="md:grid md:grid-cols-3 md:gap-5"
          label="Galerie foto aparatură oftalmologică"
        >
          {CABINET_EQUIPMENT_PHOTOS.map((photo, idx) => (
            <motion.div
              key={photo.id}
              role="button"
              tabIndex={0}
              aria-label={`Deschide imaginea: ${photo.alt}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => setLightboxImage(photo)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxImage(photo);
                }
              }}
              className={`group relative rounded-3xl overflow-hidden bg-[#F4EFE6] border border-[#E5DEC9] shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer ${photo.gridClass}`}
            >
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes={photo.sizes}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                className={`w-full h-full object-cover ${photo.imgPosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
              />
            </motion.div>
          ))}
        </MobileCarouselGrid>

        <div className="mt-6 sm:mt-8 flex justify-center">
          <a
            href="tel:+40721316224"
            aria-label="Sună pentru programări la Beta Optic: 0721 316 224"
            className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 min-h-[44px] rounded-full bg-[#172554] text-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#172554] text-xs sm:text-sm font-bold tracking-wider shadow-md transition-all duration-300 group"
          >
            <Phone className="w-4 h-4 text-[#C5A059] group-hover:text-[#172554] transition-colors shrink-0" aria-hidden="true" />
            <span>Programări : 0721 316 224</span>
          </a>
        </div>
      </section>
      </main>

      {/* Bottom Visit & Atelier Invitation Section */}
      <section className="py-14 sm:py-20 max-sm:pb-[max(3.5rem,calc(2rem+env(safe-area-inset-bottom)))] px-4 sm:px-6 md:px-16 w-full bg-[#172554] text-[#FAF8F5] relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8">

          <div className="w-14 h-14 rounded-full bg-[#FAF8F5]/90 p-2.5 flex items-center justify-center mx-auto border border-[#FAF8F5]/30">
            <img
              src={glassesLogo}
              alt="Sigla Beta Optic Timișoara"
              width="48"
              height="34"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="space-y-3">
            <p className="text-sm sm:text-base md:text-lg text-[#FAF8F5]/75 max-w-2xl mx-auto font-normal leading-relaxed">
              La Beta Optic, consultațiile sunt efectuate de medici oftalmologi cu aparatură de ultimă generație: consult oftalmologic pentru prescripții ochelari și lentile de contact, biomicroscopie, investigații biometru Topcon MYAH, screening miopie (măsurarea axului antero-posterior pentru monitorizarea stopării miopiei), analiză sindrom ochi uscat, topografie corneană (screening Keratoconus) și măsurarea tensiunii oculare.
            </p>

            <p className="text-sm sm:text-base md:text-lg font-bold py-3 sm:py-5">
              *Prețul consultației variază între 200 și 350 de RON.
            </p>

            <h3 className="serif-title text-2xl sm:text-4xl md:text-5xl font-bold text-[#FAF8F5]">
              Te Așteptăm la Beta Optic Timișoara
            </h3>
          </div>
          <div className="pt-8 text-xs sm:text-sm font-bold text-[#FAF8F5]/50 border-t border-[#FAF8F5]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>
              Strada Lucian Blaga 7, Timișoara • Luni - Vineri : 09:00 - 18:00 <br /> Sâmbătă : 09:00 - 13:00
            </span>
            <span>BETA OPTIC S.R.L. © {new Date().getFullYear()}</span>
          </div>

          <p className="pt-4 border-t border-[#FAF8F5]/10 text-[11px] leading-relaxed text-[#FAF8F5]/55">
            BETA OPTIC S.R.L. • CUI: RO16756834 • Reg. Com.: J2004002591355 • Sediu social: Jud. Timiș, Mun. Timișoara, Str. Lucian Blaga, nr. 7, SAD1, Parter • E-mail:{' '}
            <a
              href="mailto:betaoptic@yahoo.com"
              className="hover:text-[#C5A059] transition-colors underline-offset-2 hover:underline"
            >
              betaoptic@yahoo.com
            </a>
          </p>

        </div>
      </section>

      {/* Lightbox Modal for Cabinet Equipment Photos */}
      <AnimatePresence>
        {lightboxImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#172554]/85 backdrop-blur-md"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#172554] rounded-3xl overflow-hidden border border-[#E5DEC9]/30 shadow-2xl"
            >
              <button
                onClick={() => setLightboxImage(null)}
                aria-label="Închide imaginea"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-11 h-11 md:w-10 md:h-10 rounded-full bg-[#FAF8F5]/90 text-[#172554] flex items-center justify-center hover:bg-[#C5A059] transition-colors cursor-pointer shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center justify-center max-h-[85dvh] overflow-hidden">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  className="w-full max-h-[85dvh] object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Appointment Booking Modal (lăsat pregătit / comentat dacă este necesar) */}
      {selectedDoctorForModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172554]/75 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) closeBookingModal(); }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-[#FAF8F5] text-[#172554] rounded-3xl p-6 sm:p-8 border border-[#E5DEC9] shadow-2xl relative"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#172554]/10 mb-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold block">
                  Programare Consultație
                </span>
                <h3 id="booking-modal-title" className="serif-title text-2xl font-bold text-[#172554]">
                  {selectedDoctorForModal.name}
                </h3>
                <p className="text-xs text-[#172554]/60">
                  {selectedDoctorForModal.title}
                </p>
              </div>

              <button
                onClick={closeBookingModal}
                aria-label="Închide"
                className="w-11 h-11 md:w-8 md:h-8 rounded-full border border-[#172554]/20 flex items-center justify-center hover:bg-[#172554] hover:text-[#FAF8F5] text-xs transition-colors"
              >
                ✕
              </button>
            </div>

            {bookingSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#172554] text-[#C5A059] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="serif-title text-2xl font-bold text-[#172554]">
                  Continuă în WhatsApp
                </h4>
                <p className="text-xs text-[#172554]/75 max-w-xs mx-auto">
                  Mulțumim{patientName ? `, ${patientName}` : ''}! Am deschis WhatsApp cu mesajul precompletat — apasă „Trimite” acolo, iar noi te contactăm la <strong>{patientPhone}</strong> pentru confirmarea orei exacte.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-wider text-[#172554]/70 mb-1.5">
                    Nume și Prenume *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="ex. Popescu Ion"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4EFE6] border border-[#172554]/20 text-[#172554] text-base sm:text-sm focus:outline-none focus:border-[#172554]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#172554]/70 mb-1.5">
                    Număr de Telefon *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    maxLength={30}
                    pattern="[0-9+()\s.\-]{6,30}"
                    title="Introdu un număr de telefon valid"
                    autoComplete="tel"
                    placeholder="ex. 0721 000 000"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4EFE6] border border-[#172554]/20 text-[#172554] text-base sm:text-sm focus:outline-none focus:border-[#172554]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-date" className="block text-xs font-semibold uppercase tracking-wider text-[#172554]/70 mb-1.5">
                    Ziua Preferată (Opțional)
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={patientDate}
                    onChange={(e) => setPatientDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4EFE6] border border-[#172554]/20 text-[#172554] text-base sm:text-sm focus:outline-none focus:border-[#172554]"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={closeBookingModal}
                    className="w-1/2 py-3 min-h-[44px] rounded-xl border border-[#172554]/20 text-xs uppercase font-semibold text-[#172554] hover:bg-[#F4EFE6] transition-colors"
                  >
                    Anulează
                  </button>

                  <button
                    type="submit"
                    className="w-1/2 py-3 min-h-[44px] rounded-xl bg-[#172554] text-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#172554] text-xs uppercase font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Trimite pe WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}

    </div>
  );
}

import React, { useEffect } from 'react';
import glassesLogo from '../assets/glasses-logo.webp';
import { ArrowLeft, FileText } from 'lucide-react';
import LocationSection from './LocationSection';

export const COMPANY_LEGAL_INFO = {
  legalName: 'BETA OPTIC S.R.L.',
  cui: 'RO16756834',
  regCom: 'J2004002591355',
  registeredOffice: 'Jud. Timiș, Municipiul Timișoara, Strada Lucian Blaga, nr. 7, SAD1, Parter',
  workingPointMain: 'Strada Lucian Blaga nr. 7, 300002 Timișoara, Jud. Timiș',
  workingPointOutlet: 'Strada Paris nr. 2a, 300003 Timișoara, Jud. Timiș',
  contactEmail: 'betaoptic@yahoo.com',
  phoneDisplay: '+40 721 316 224',
};

function LegalHeader({ onBack }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#172554]/10 px-4 sm:px-6 md:px-16 py-3 sm:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-6 w-full sm:w-auto">
          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                if (onBack) onBack();
              }
            }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[42px] md:min-h-0 rounded-full border border-[#172554]/20 bg-[#F4EFE6] hover:bg-[#172554] hover:text-[#FAF8F5] text-[11px] sm:text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-xs group cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C5A059] group-hover:text-[#FAF8F5] group-hover:-translate-x-1 transition-transform shrink-0" />
            <span>Pagina Principală</span>
          </a>

          <div className="h-6 w-px bg-[#172554]/15 hidden sm:block" />

          <a
            href="/"
            aria-label="Beta Optic Timișoara — Pagina Principală"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                if (onBack) onBack();
              }
            }}
            className="flex items-center gap-2 sm:gap-2.5 min-h-[42px] md:min-h-0 text-left cursor-pointer group shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#172554]/30 flex items-center justify-center bg-[#FAF8F5] p-1.5 shrink-0">
              <img
                src={glassesLogo}
                alt="Sigla Beta Optic Timișoara"
                width="36"
                height="26"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="serif-title text-sm sm:text-lg font-bold tracking-wider sm:tracking-widest text-[#172554] uppercase leading-none block whitespace-nowrap">
                BETA OPTIC<sup className="text-[9px] sm:text-[10px] font-bold align-super ml-0.5">®</sup>
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.25em] text-[#172554]/60 uppercase font-bold block mt-0.5">
                Timișoara
              </span>
            </div>
          </a>
        </div>
      </div>
    </header>
  );
}

/**
 * Dedicated General GDPR Privacy Policy Page (/politica-de-confidentialitate)
 */
export function PrivacyPolicyPage({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#FAF8F5] text-[#172554] selection:bg-[#172554] selection:text-[#FAF8F5] font-sans antialiased overflow-x-hidden">
      <LegalHeader onBack={onBack} />

      <main className="py-12 sm:py-16 px-4 sm:px-6 md:px-16 max-w-4xl mx-auto space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-xs font-bold uppercase tracking-widest">
            <FileText className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Protecția Datelor (GDPR)</span>
          </div>
          <h1 className="serif-title text-3xl sm:text-5xl font-bold text-[#172554]">
            Politica de Confidențialitate (GDPR)
          </h1>
          <p className="text-xs text-[#172554]/60">
            Ultima actualizare: 21 Decembrie 2026
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#F4EFE6] border border-[#E5DEC9] space-y-6 text-sm sm:text-base leading-relaxed text-[#172554]/90">
          <section className="space-y-2">
            <h2 className="serif-title text-2xl font-bold text-[#172554]">
              1. Informații Generale și Date de Contact
            </h2>
            <p>
              Website-ul <strong>betaoptic.ro</strong> este operat de <strong>{COMPANY_LEGAL_INFO.legalName}</strong>,
              CUI <strong>{COMPANY_LEGAL_INFO.cui}</strong>, Nr. Reg. Comerțului{' '}
              <strong>{COMPANY_LEGAL_INFO.regCom}</strong>, cu sediul social în{' '}
              <strong>{COMPANY_LEGAL_INFO.registeredOffice}</strong> și punctele de lucru în:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Beta Optic (Sediu Central):</strong> {COMPANY_LEGAL_INFO.workingPointMain}
              </li>
              <li>
                <strong>Beta Optic Outlet:</strong> {COMPANY_LEGAL_INFO.workingPointOutlet}
              </li>
            </ul>
            <p>
              Pentru orice solicitări privind protecția datelor cu caracter personal, ne poți
              contacta la adresa de e-mail <strong>{COMPANY_LEGAL_INFO.contactEmail}</strong> sau la
              numărul de telefon{' '}
              <a
                href="tel:+40721316224"
                className="font-bold text-[#172554] hover:text-[#C5A059] underline-offset-2 hover:underline"
              >
                {COMPANY_LEGAL_INFO.phoneDisplay}
              </a>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="serif-title text-2xl font-bold text-[#172554]">
              2. Prelucrarea Datelor cu Caracter Personal
            </h2>
            <p>
              Website-ul <strong>betaoptic.ro</strong> are caracter informativ și nu colectează
              date personale prin formulare de înscriere sau abonare. Datele furnizate voluntar de
              dumneavoastră atunci când ne contactați telefonic sau direct în cabinet (nume, număr
              de telefon, date necesare programării consultului oftalmologic sau executării comenzii
              de ochelari) sunt prelucrate exclusiv în scopul furnizării serviciilor medicale și
              optice solicitate, conform Regulamentului (UE) 2016/679 (GDPR).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="serif-title text-2xl font-bold text-[#172554]">
              3. Durata de Stocare și Confidențialitate
            </h2>
            <p>
              Datele cu caracter personal sunt păstrate în condiții de securitate doar pe durata
              necesară îndeplinirii scopului pentru care au fost colectate și a obligațiilor legale
              aplicabile. Nu vindem și nu cedăm datele dumneavoastră către terți.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="serif-title text-2xl font-bold text-[#172554]">
              4. Drepturile Tale Conform GDPR
            </h2>
            <p>
              Conform Regulamentului (UE) 2016/679 (GDPR), beneficiați de: dreptul de acces la date,
              dreptul la rectificare, dreptul la ștergerea datelor („dreptul de a fi uitat”),
              dreptul la restricționarea prelucrării, dreptul la portabilitate, dreptul la opoziție
              și dreptul de a retrage oricând un consimțământ acordat anterior.
            </p>
            <p>
              Pentru exercitarea acestor drepturi ne puteți contacta la{' '}
              <strong>{COMPANY_LEGAL_INFO.contactEmail}</strong> sau telefonic la{' '}
              <a
                href="tel:+40721316224"
                className="font-bold text-[#172554] hover:text-[#C5A059] underline-offset-2 hover:underline"
              >
                {COMPANY_LEGAL_INFO.phoneDisplay}
              </a>. De asemenea, aveți dreptul de a
              depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu
              Caracter Personal (ANSPDCP — www.dataprotection.ro).
            </p>
          </section>
        </div>
      </main>

      <LocationSection />
    </div>
  );
}

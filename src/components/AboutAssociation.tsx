import ExplanationCard from './ExplanationCard';
import React from 'react';
import { Shield, Building2, MapPin, Award, CheckCircle2, Lock, FileText, AlertCircle } from 'lucide-react';
import { ORGANIZATION_CONFIG } from '../config/organization';

export default function AboutAssociation() {
  return (
    <section id="asociacion" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Image & Official Identifiers */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-emerald-500/30 shadow-2xl group">
              <img 
                src="https://res.cloudinary.com/dw4k14vmn/image/upload/v1784514650/Imagen_generada_1_2_zbzmgd.png" 
                alt="Instalaciones e investigación asociativa de Bio Extractos Medicinales en Chubut" 
                className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md p-4 rounded-2xl border border-emerald-900/50">
                <span className="text-xs font-bold text-emerald-400 block mb-1">
                  Comodoro Rivadavia • Chubut
                </span>
                <p className="text-xs text-gray-300">
                  Salud e investigación en Chubut.
                </p>
              </div>
            </div>

            {/* Config Central - Legal Placeholders Card */}
            <ExplanationCard title="Datos institucionales" brief="CUIT, matrícula y domicilio legal." icon={<Building2 className="h-5 w-5" />}>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gray-400">Entidad:</span>
                <span className="font-semibold text-white">{ORGANIZATION_CONFIG.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gray-400">Tipo Jurídico:</span>
                <span className="text-emerald-300">{ORGANIZATION_CONFIG.legalType}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gray-400">CUIT:</span>
                <span className="font-mono text-gray-200">{ORGANIZATION_CONFIG.cuit}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gray-400">Matrícula Personería:</span>
                <span className="font-mono text-gray-200">{ORGANIZATION_CONFIG.matricula}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400">Domicilio Legal:</span>
                <span className="text-right text-gray-200">{ORGANIZATION_CONFIG.domicilioLegal}</span>
              </div>
            </ExplanationCard>
          </div>

          {/* Column 2: Text & Institutional Governance */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3.5 py-1 rounded-full border border-emerald-800">
                La Asociación Civil
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 text-white leading-tight">
                Investigación, salud y contención social para pacientes en Chubut
              </h2>
            </div>

            <ExplanationCard title="Qué hace la asociación" brief="Acompañamiento a pacientes en Chubut, sin fines de lucro.">
              <p>
              La <strong className="text-white">{ORGANIZATION_CONFIG.name}</strong> es una institución sin fines de lucro constituida para garantizar a sus socios adherentes un ámbito de acompañamiento integral, asesoramiento legal y articulación médico-paciente para el uso terapéutico del cannabis y sus derivados.
            </p>

            <p className="mt-3">
              Operamos en estricta conformidad con el marco regulatorio nacional y provincial, promoviendo el cultivo colectivo amparado en la ley, el control de calidad, el seguimiento de la respuesta clínica y el respeto irrestricto por los derechos del usuario de salud.
            </p>
            </ExplanationCard>

            {/* List of Principles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <ExplanationCard heading="h4" title="Carácter No Comercial" brief="La cuota sostiene a la asociación." icon={<CheckCircle2 className="h-4 w-4" />}>
                <p>No comercializamos ni comercializaremos cannabis ni derivados. La cuota financia el objeto social.</p>
              </ExplanationCard>

              <ExplanationCard heading="h4" title="Comisión Directiva" brief="Revisa las solicitudes de adhesión." icon={<CheckCircle2 className="h-4 w-4" />}>
                <p>Órgano colegiado de gestión, responsable de la revisión y aprobación de las solicitudes de adhesión.</p>
              </ExplanationCard>

              <ExplanationCard heading="h4" title="Acompañamiento Médico" brief="Articulación con profesionales de la salud." icon={<CheckCircle2 className="h-4 w-4" />}>
                <p>Articulación constante con profesionales de la salud capacitados en fitoterapéuticos y endocannabinología.</p>
              </ExplanationCard>

              <ExplanationCard heading="h4" title="Resguardo Legal" brief="Orientación ante dudas legales." icon={<CheckCircle2 className="h-4 w-4" />}>
                <p>Protección y orientación legal permanente ante traslados o tenencia en territorio provincial y nacional.</p>
              </ExplanationCard>
            </div>

            {/* Legal Notice */}
            <div className="bg-emerald-950/40 border border-emerald-800/50 rounded-2xl p-4 text-xs text-emerald-200/90 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {ORGANIZATION_CONFIG.disclaimers.nonCommercial}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

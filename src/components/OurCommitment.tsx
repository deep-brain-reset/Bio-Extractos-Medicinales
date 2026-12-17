import ExplanationCard from './ExplanationCard';
import React from 'react';
import { HeartHandshake, ShieldCheck, FileText, Stethoscope, Scale } from 'lucide-react';

export default function OurCommitment() {
  const pillars = [
    {
      icon: HeartHandshake,
      title: "Acompañamiento Responsable",
      brief: "Orientación durante la adhesión.",
      desc: "Brindamos contención humana e información clara durante la vinculación asociativa y el seguimiento del paciente."
    },
    {
      icon: ShieldCheck,
      title: "Confidencialidad y Privacidad",
      brief: "Cuidado de tus datos.",
      desc: "Tratamiento y protección rigurosa de datos personales y sensibles amparados en la Ley Nacional 25.326 de Habeas Data."
    },
    {
      icon: FileText,
      title: "Transparencia Institucional",
      brief: "Actas y rendición de cuentas.",
      desc: "Gestión bajo personería jurídica de asociación civil, actas de Comisión Directiva y rendición asociativa permanente."
    },
    {
      icon: Stethoscope,
      title: "Respeto por la Indicación Médica",
      brief: "Con indicación profesional.",
      desc: "Toda participación requiere orden e indicación médica emitida por profesional de la salud matriculado en Argentina."
    },
    {
      icon: Scale,
      title: "Cumplimiento de la Normativa Vigente",
      brief: "Marco nacional y provincial.",
      desc: "Actuación enmarcada en la Ley 27.350, Ley Provincial de Chubut 790/24 y decretos reglamentarios correspondientes."
    }
  ];

  return (
    <section className="py-16 bg-slate-950 border-y border-emerald-900/30 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-3.5 py-1 rounded-full border border-emerald-800/50">
            Valores de Gestión
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 text-white">
            Nuestro Compromiso Institucional
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">
            Cinco principios que guían nuestro trabajo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {pillars.map(({ icon: Icon, title, brief, desc }) => (
            <React.Fragment key={title}>
              <ExplanationCard title={title} brief={brief} icon={<Icon className="h-5 w-5" />}>
                <p>{desc}</p>
              </ExplanationCard>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

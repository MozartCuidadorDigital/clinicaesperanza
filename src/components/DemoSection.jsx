import React, { useEffect } from 'react';
import {
  SparklesIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  CheckBadgeIcon,
  CalendarDaysIcon,
  MicrophoneIcon,
  DocumentCheckIcon,
  IdentificationIcon,
  MapPinIcon,
  HomeIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const DemoSection = () => {
  useEffect(() => {
    console.log('DemoSection mounted - ElevenLabs ConvAI widget is loaded directly in HTML');
  }, []);

  return (
    <section id="demo-section" className="py-20 bg-gradient-to-b from-background to-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-primary/10 border border-primary/30 rounded-full text-primary backdrop-blur-sm">
            <ChatBubbleLeftRightIcon className="w-4 h-4" />
            <span className="text-sm font-medium">Agendamiento Clínica Esperanza</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Portal de <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Agendamientos</span> Clínica Esperanza
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
           Agenda tus mamografías de manera rápida, segura y sencilla a través de nuestro sistema inteligente.
          </p>
        </div>

        {/* Flujo de Agendamiento */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-background rounded-2xl border border-primary/20 shadow p-8">
            <div className="flex items-center gap-2 mb-6">
              <CalendarDaysIcon className="w-6 h-6 text-primary" />
              <h3 className="text-text-primary font-semibold text-xl">Proceso de Agendamiento</h3>
            </div>
            <ol className="space-y-4 text-sm text-text-secondary">
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">1</div>
                <div>
                  <p className="font-semibold text-text-primary mb-1">El paciente solicita el servicio</p>
                  <p>Inicia contacto a través del portal y especifica que requiere una mamografía o examen diagnóstico.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">2</div>
                <div>
                  <p className="font-semibold text-text-primary mb-1">Identificación y verificación</p>
                  <p>El agente verifica los datos del paciente y si requiere convenio o es remitido por una entidad. Se confirma el tipo de examen requerido.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">3</div>
                <div>
                  <p className="font-semibold text-text-primary mb-1">Verificación de autorización</p>
                  <p>El agente verifica si el examen requiere autorización. Si es así, solicita el número de autorización; si no, continúa con el proceso.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">4</div>
                <div>
                  <p className="font-semibold text-text-primary mb-1">Consulta de disponibilidad</p>
                  <p>El agente ofrece SEDES disponibles para la mamografía y muestra FECHAS y HORARIOS disponibles.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">5</div>
                <div>
                  <p className="font-semibold text-text-primary mb-1">Confirmación de la cita</p>
                  <p>El agente agenda la mamografía y proporciona la confirmación al paciente con todos los detalles del examen.</p>
                </div>
              </li>
            </ol>
          </div>
        </div>

        {/* Servicios */}
        <div className="max-w-6xl mx-auto mt-10">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Nuestros Servicios</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              'Mamografías digitales',
              'Ecografías mamarias',
              'Biopsias mamarias',
              'Consulta especializada',
              'Estudios de detección temprana',
              'Seguimiento de resultados',
              'Interpretación de exámenes',
              'Segunda opinión médica',
              'Atención personalizada',
              'Disponibilidad 24/7',
              'Equipo médico certificado',
              'Tecnología de última generación'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-surface border border-primary/20 rounded-xl px-4 py-3">
                <CheckBadgeIcon className="w-5 h-5 text-primary" />
                <span className="text-sm text-text-secondary">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Notas y canales */}
        <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
            <h4 className="text-text-primary font-semibold mb-3">Notas importantes</h4>
            <ul className="text-sm text-text-secondary space-y-2">
              <li>• El asistente genera un consecutivo de agendamiento por cada cita.</li>
              <li>• Si requieres autorización, debes presentarla vigente el día del examen.</li>
              <li>• La autorización debe coincidir con paciente, tipo de examen y vigencia.</li>
              <li>• Para mamografías, es recomendable no usar desodorante el día del examen.</li>
              <li>• Llega 15 minutos antes de tu cita con tu documento de identidad.</li>
            </ul>
          </div>
          <div className="p-6 bg-background border border-primary/20 rounded-2xl">
            <h4 className="text-text-primary font-semibold mb-3">Canales de contacto</h4>
            <div className="space-y-3 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <ChatBubbleLeftRightIcon className="w-5 h-5 text-primary" />
                <span>Asistente virtual: usa el widget en la esquina inferior derecha para agendar por chat o voz.</span>
              </div>
              <div className="flex items-center gap-2">
                <MicrophoneIcon className="w-5 h-5 text-primary" />
                <span>Comunicación flexible: elige entre escribir o hablar con nuestro asistente inteligente.</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPinIcon className="w-5 h-5 text-primary" />
                <span>Atención en nuestras sedes especializadas en La Guajira.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Estado del widget */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 text-green-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Portal disponible 24/7 — usa el asistente virtual en la esquina inferior derecha</span>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2 text-text-muted">
            <ShieldCheckIcon className="w-5 h-5" />
            <span className="text-sm">Proceso Seguro</span>
          </div>
          <div className="flex items-center gap-2 text-text-muted">
            <LockClosedIcon className="w-5 h-5" />
            <span className="text-sm">Datos Protegidos</span>
          </div>
          <div className="flex items-center gap-2 text-text-muted">
            <CheckBadgeIcon className="w-5 h-5" />
            <span className="text-sm">Atención Profesional</span>
          </div>
        </div>
      </div>

      {/* El widget de ElevenLabs se carga en index.html */}
    </section>
  );
};

export default DemoSection;

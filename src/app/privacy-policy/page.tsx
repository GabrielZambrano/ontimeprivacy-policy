import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#2d1b4e]">
      {/* Header */}
      <header className="bg-[#3d2b5e] px-6 py-4 flex justify-between items-center">
        <h1 className="text-white text-lg font-semibold uppercase">ONTIME-SERVICE S.A.S.</h1>
        <Link 
          href="/" 
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg shadow-md transition-colors"
        >
          ← Volver al Inicio
        </Link>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6">
        <div className="bg-[#1a1a1a] rounded-lg p-8 shadow-2xl">
          {/* Shield Icon */}
          <div className="flex justify-center mb-4">
            <div className="bg-[#8b5cf6] rounded-full p-3">
              <svg 
                className="w-8 h-8 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" 
                />
              </svg>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-center mb-2 text-[#ec4899]">
            Política de Privacidad y Tratamiento de Datos
          </h1>
          
          {/* Update Date */}
          <p className="text-center text-white text-sm mb-8">
            Última actualización: 29 de noviembre de 2025
          </p>

          {/* Content */}
          <div className="space-y-6 text-white">
            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold mb-3 text-white">1. Introducción</h2>
              <p className="leading-relaxed">
                Bienvenido a ONTIME-SERVICE S.A.S. ("nosotros", "nuestro"). Nos comprometemos a proteger su privacidad. Esta Política de Privacidad explica cómo recopilamos, usamos, divulgamos y salvaguardamos su información cuando visita nuestro sitio web (el "Sitio"). Lea atentamente esta política de privacidad. Si no está de acuerdo con los términos de esta política de privacidad, no acceda al sitio.
              </p>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold mb-3 text-white">2. Recopilación de su Información</h2>
              <p className="mb-4 leading-relaxed">
                Podemos recopilar información sobre usted de varias maneras. La información que podemos recopilar en el Sitio incluye:
              </p>
              
              <div className="ml-4 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#ec4899]">Datos Personales</h3>
                  <p className="leading-relaxed">
                    Información de identificación personal, como su nombre, dirección de correo electrónico y número de teléfono, que usted nos proporciona voluntariamente cuando se registra en el Sitio o cuando elige participar en diversas actividades relacionadas con el Sitio, como el envío de formularios de contacto.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#ec4899]">Datos Derivados</h3>
                  <p className="leading-relaxed">
                    Información que nuestros servidores recopilan automáticamente cuando accede al Sitio, como su dirección IP, su tipo de navegador, su sistema operativo, sus tiempos de acceso y las páginas que ha visto directamente antes y después de acceder al Sitio.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold mb-3 text-white">3. Uso de su Información</h2>
              <p className="mb-4 leading-relaxed">
                Tener información precisa sobre usted nos permite brindarle una experiencia fluida, eficiente y personalizada. Específicamente, podemos usar la información recopilada sobre usted a través del Sitio para:
              </p>
              <ul className="list-disc ml-6 space-y-2 leading-relaxed">
                <li>Procesar sus solicitudes y responder a sus consultas.</li>
                <li>Enviarle un correo electrónico con respecto a su consulta o servicio.</li>
                <li>Mejorar la eficiencia y el funcionamiento del Sitio.</li>
                <li>Monitorear y analizar el uso y las tendencias para mejorar su experiencia con el Sitio.</li>
                <li>Notificarle las actualizaciones del Sitio.</li>
                <li>Solicitar comentarios y contactarlo sobre su uso del Sitio o nuestros servicios.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold mb-3 text-white">4. Divulgación de su Información</h2>
              <p className="mb-4 leading-relaxed">
                No compartiremos su información con terceros excepto como se describe en esta Política de Privacidad o con su consentimiento. Podemos compartir información sobre usted en ciertas situaciones:
              </p>
              <div className="ml-4 space-y-3">
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#ec4899]">Por Ley o para Proteger Derechos:</h3>
                  <p className="leading-relaxed">
                    Si creemos que la divulgación es necesaria para responder a un proceso legal, para investigar o remediar posibles violaciones de nuestras políticas, o para proteger los derechos, la propiedad y la seguridad de otros.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#ec4899]">Proveedores de Servicios Externos:</h3>
                  <p className="leading-relaxed">
                    Podemos compartir su información con proveedores externos que realizan servicios para nosotros o en nuestro nombre, incluido el análisis de datos, entrega de correo electrónico, servicios de alojamiento, y servicio al cliente.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold mb-3 text-white">5. Seguridad de su Información</h2>
              <p className="leading-relaxed">
                Utilizamos medidas de seguridad administrativas, técnicas y físicas para ayudar a proteger su información personal. Si bien hemos tomado medidas razonables para proteger la información personal que nos proporciona, tenga en cuenta que a pesar de nuestros esfuerzos, ninguna medida de seguridad es perfecta o impenetrable, y ningún método de transmisión de datos puede garantizarse contra cualquier intercepción u otro tipo de uso indebido.
              </p>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl font-bold mb-3 text-white">6. Política para Niños</h2>
              <p className="leading-relaxed">
                No solicitamos conscientemente información ni comercializamos a niños menores de 13 años. Si nos damos cuenta de que hemos recopilado información personal de un niño menor de 13 años sin verificación del consentimiento de los padres, eliminaremos esa información lo más rápido posible.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl font-bold mb-3 text-white">7. Cambios a esta Política de Privacidad</h2>
              <p className="leading-relaxed">
                Podemos actualizar esta Política de Privacidad de vez en cuando. Le notificaremos cualquier cambio publicando la nueva Política de Privacidad en el Sitio. Se le recomienda revisar esta Política de Privacidad periódicamente para cualquier cambio. Los cambios a esta Política de Privacidad son efectivos cuando se publican en esta página.
              </p>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl font-bold mb-3 text-white">8. Contáctenos</h2>
              <p className="mb-4 leading-relaxed">
                Si tiene preguntas o comentarios sobre esta Política de Privacidad, contáctenos en:
              </p>
              <div className="bg-[#2a2a2a] rounded-lg p-4 space-y-2">
                <p className="font-semibold text-[#ec4899]">ONTIME-SERVICE S.A.S.</p>
                <p>Correo Electrónico: <a href="mailto:info@ontimeservices.click" className="text-blue-400 hover:text-blue-300 underline">info@ontimeservices.click</a></p>
                <p>Teléfono: <a href="tel:+593999555799" className="text-blue-400 hover:text-blue-300 underline">+593999555799</a></p>
                <p>Dirección: Calle FRAY VICENTE SOLANO Intersección LA CONDAMINE Número de piso E12-1, QUITO, PICHINCHA, ECUADOR.</p>
              </div>
            </section>

            {/* Section 9 - Link to Data Deletion */}
            <section className="pt-4 border-t border-gray-700">
              <h2 className="text-2xl font-bold mb-3 text-white">9. Eliminación de Datos</h2>
              <p className="leading-relaxed">
                Puedes solicitar la eliminación de tus datos siguiendo las instrucciones en:{" "}
                <Link href="/data-deletion" className="text-blue-400 hover:text-blue-300 underline">
                  /data-deletion
                </Link>
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
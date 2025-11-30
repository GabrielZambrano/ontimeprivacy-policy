import Link from "next/link";

export default function DataDeletion() {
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
          <h1 className="text-4xl font-bold mb-6 text-center text-[#ec4899]">
            Eliminación de Datos de Usuario
          </h1>

          <div className="space-y-6 text-white">
            <p className="leading-relaxed">
              Si deseas eliminar tus datos personales relacionados con tu uso de nuestras aplicaciones o servicios,
              sigue las siguientes instrucciones:
            </p>

            <ol className="list-decimal ml-6 space-y-3 leading-relaxed">
              <li>Envía un correo a <strong className="text-[#ec4899]">soporte@ontimeservices.click</strong></li>
              <li>En el asunto escribe: <strong className="text-[#ec4899]">"Eliminación de datos de usuario"</strong></li>
              <li>Incluye tu nombre completo, correo y número telefónico registrado.</li>
            </ol>

            <div className="bg-[#2a2a2a] rounded-lg p-4 border-l-4 border-[#ec4899]">
              <p className="leading-relaxed">
                Procesaremos la solicitud y eliminaremos tu información en un plazo máximo de 30 días conforme a la normativa aplicable.
              </p>
            </div>

            <div className="pt-4 border-t border-gray-700">
              <h2 className="text-2xl font-bold mb-3 text-white">Información de Contacto</h2>
              <div className="bg-[#2a2a2a] rounded-lg p-4 space-y-2">
                <p className="font-semibold text-[#ec4899]">ONTIME-SERVICE S.A.S.</p>
                <p>Correo Electrónico: <a href="mailto:info@ontimeservices.click" className="text-blue-400 hover:text-blue-300 underline">info@ontimeservices.click</a></p>
                <p>Teléfono: <a href="tel:+593999555799" className="text-blue-400 hover:text-blue-300 underline">+593999555799</a></p>
                <p>Dirección: Calle FRAY VICENTE SOLANO Intersección LA CONDAMINE Número de piso E12-1, QUITO, PICHINCHA, ECUADOR.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
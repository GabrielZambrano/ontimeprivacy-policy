import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#2d1b4e]">
      {/* Header */}
      <header className="bg-[#3d2b5e] px-6 py-4">
        <h1 className="text-white text-lg font-semibold uppercase">ONTIME-SERVICE S.A.S.</h1>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6">
        <div className="bg-[#1a1a1a] rounded-lg p-8 shadow-2xl">
          <h1 className="text-4xl font-bold mb-4 text-center text-[#ec4899]">
            On Time Service
          </h1>
          
          <p className="text-center text-white text-lg mb-8">
            Bienvenido a la página de políticas de On Time Service S.A.S.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 mt-8">
            <Link 
              href="/privacy-policy"
              className="block bg-[#2a2a2a] hover:bg-[#333333] border-2 border-[#ec4899] rounded-lg p-6 transition-all hover:scale-105"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="bg-[#ec4899] rounded-full p-3">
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
              <h2 className="text-xl font-semibold mb-2 text-center text-[#ec4899]">Política de Privacidad</h2>
              <p className="text-gray-300 text-center">Conoce cómo protegemos y gestionamos tus datos personales.</p>
            </Link>
            
            <Link 
              href="/data-deletion"
              className="block bg-[#2a2a2a] hover:bg-[#333333] border-2 border-[#8b5cf6] rounded-lg p-6 transition-all hover:scale-105"
            >
              <div className="flex items-center justify-center mb-4">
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
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
                    />
                  </svg>
                </div>
              </div>
              <h2 className="text-xl font-semibold mb-2 text-center text-[#8b5cf6]">Eliminación de Datos</h2>
              <p className="text-gray-300 text-center">Solicita la eliminación de tus datos personales.</p>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
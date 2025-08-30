import { Link } from 'react-router-dom';
import { getCurrentUser } from '../services/auth';

export default function Home() {
  const user = getCurrentUser();

  // Mapping layanan
  const serviceTypeMapping = {
    GROOMING: { 
      name: "Grooming", 
      color: "bg-pink-50", 
      hoverColor: "hover:bg-pink-100", 
      barColor: "bg-pink-400",
      image: "/GROOMING.jpg",
      description: "Perawatan menyeluruh untuk hewan peliharaan."
    },
    VAKSINASI: { 
      name: "Vaksinasi", 
      color: "bg-red-50", 
      hoverColor: "hover:bg-red-100", 
      barColor: "bg-red-400",
      image: "/VAKSIN.jpg",
      description: "Melindungi hewan dari penyakit berbahaya."
    },
    STERILISASI: { 
      name: "Sterilisasi", 
      color: "bg-indigo-50", 
      hoverColor: "hover:bg-indigo-100", 
      barColor: "bg-indigo-400",
      image: "/STERILISASI.jpg",
      description: "Prosedur medis untuk kesehatan jangka panjang."
    },
    PEMERIKSAAN: { 
      name: "Pemeriksaan Laboratorium", 
      color: "bg-green-50", 
      hoverColor: "hover:bg-green-100", 
      barColor: "bg-green-400",
      image: "/PEMERIKSAAN.jpg",
      description: "Tes kesehatan lengkap untuk hewan peliharaan."
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col overflow-hidden relative">
      {/* Cat Paw Decorations */}
      {[...Array(12)].map((_, i) => {
        const positions = [
          'top-10 left-10',
          'top-1/4 right-20',
          'bottom-1/3 left-16',
          'top-1/5 right-1/4',
          'bottom-1/4 right-1/3',
          'top-2/3 left-1/5',
          'bottom-10 right-1/6',
          'top-1/2 left-1/3',
          'bottom-1/2 right-10',
          'top-3/4 left-1/4',
          'bottom-3/4 right-1/5',
          'top-10 right-10'
        ];
        const sizes = ['w-10 h-10', 'w-8 h-8', 'w-12 h-12', 'w-9 h-9'];
        const opacities = ['opacity-10', 'opacity-20', 'opacity-30'];
        const rotations = ['rotate-0', 'rotate-12', 'rotate-45', '-rotate-12'];

        return (
          <div
            key={i}
            className={`absolute ${positions[i]} ${sizes[i % sizes.length]} ${opacities[i % opacities.length]} ${rotations[i % rotations.length]}`}
            style={{
              animation: "float 4s ease-in-out infinite",
              animationDelay: `${i * 0.5}s`
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className={i % 2 ? 'text-purple-300' : 'text-orange-200'}
            >
              <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm-1 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm3 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-6 6c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z" />
            </svg>
          </div>
        );
      })}

      <main className="flex-grow flex items-center justify-center px-6 sm:px-10 z-10">
        <div className="text-center max-w-5xl">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <img
              src="LOGO.png"
              alt="PetCare Logo"
              className="h-28 w-auto object-contain drop-shadow-lg"
            />
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 leading-snug">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
              PetCare
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Professional grooming, care, and health services for your beloved pets.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-5 mb-12">
            {user ? (
              <Link
                to={user.role === 'ADMIN' ? '/admin/dashboard' : '/user/dashboard'}
                className="px-8 py-3 sm:px-10 sm:py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 text-base sm:text-lg"
              >
                Go to Dashboard 🐾
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="px-8 py-3 sm:px-10 sm:py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 text-base sm:text-lg"
                >
                  Get started ✨
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-3 sm:px-10 sm:py-4 bg-white text-orange-500 border-2 border-orange-400 font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 text-base sm:text-lg"
                >
                  Login 🔑
                </Link>
              </>
            )}
          </div>

          {/* Services Section */}
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-12 mb-6">
            Our Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {Object.values(serviceTypeMapping).map((service) => (
              <div
                key={service.name}
                className={`p-4 sm:p-6 rounded-2xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1 ${service.color} ${service.hoverColor}`}
              >
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-cover mx-auto mb-3 rounded-full shadow-md"
                />
                <h3 className="font-bold text-gray-800 text-base sm:text-lg mb-1">
                  {service.name}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </div>
  );
}

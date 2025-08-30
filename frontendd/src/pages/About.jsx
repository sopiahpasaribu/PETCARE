import React from 'react';

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Tentang PetCare
        </h1>
        
        <div className="flex flex-col lg:flex-row items-center mb-16">
          <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-12">
            <h2 className="text-3xl font-semibold mb-4">Cerita Kami</h2>
            <p className="text-gray-600 mb-4">
              PetCare didirikan pada tahun 2010 dengan misi memberikan perawatan terbaik untuk hewan peliharaan. 
              Kami percaya bahwa setiap hewan peliharaan layak mendapatkan perawatan yang penuh kasih sayang dan profesional.
            </p>
            <p className="text-gray-600 mb-4">
              Dimulai dari klinik kecil dengan satu dokter hewan, kini kami telah berkembang menjadi pusat perawatan 
              hewan terpercaya dengan tim yang terdiri dari 6 dokter hewan profesional dan 15 staf pendukung.
            </p>
            <p className="text-gray-600">
              Dengan fasilitas modern dan peralatan terkini, kami berkomitmen untuk memberikan 
              layanan terbaik bagi Anda dan hewan peliharaan kesayangan.
            </p>
          </div>
          <div className="lg:w-1/2 bg-orange-100 rounded-lg p-8">
            <div className="text-6xl text-center mb-4">🐾</div>
            <h3 className="text-xl font-semibold text-center mb-4">Visi Kami</h3>
            <p className="text-gray-600 text-center">
              Menjadi penyedia layanan perawatan hewan terdepan yang memberikan pelayanan terbaik 
              dengan standar profesionalisme dan kasih sayang kepada semua hewan peliharaan.
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-16">
          <h2 className="text-3xl font-semibold mb-8 text-center">Nilai-nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl text-orange-500 mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-2">Kasih Sayang</h3>
              <p className="text-gray-600">
                Kami memperlakukan setiap hewan peliharaan dengan kasih sayang dan perhatian seperti keluarga sendiri.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-orange-500 mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-2">Profesionalisme</h3>
              <p className="text-gray-600">
                Tim kami terdiri dari profesional yang berpengalaman, terlatih, dan selalu mengutamakan standar tertinggi.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-orange-500 mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-2">Kepercayaan</h3>
              <p className="text-gray-600">
                Kami membangun hubungan yang berdasarkan kepercayaan, kejujuran, dan transparansi dengan klien kami.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-orange-500 mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-2">Inovasi</h3>
              <p className="text-gray-600">
                Kami terus berinovasi dan mengikuti perkembangan terbaru dalam dunia kedokteran hewan.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-orange-100 rounded-lg p-8">
          <h2 className="text-3xl font-semibold text-center mb-8">Pencapaian Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">5.000+</div>
              <p className="text-gray-600">Hewan yang Ditangani</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">12+</div>
              <p className="text-gray-600">Tahun Pengalaman</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">20+</div>
              <p className="text-gray-600">Staf Profesional</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">98%</div>
              <p className="text-gray-600">Tingkat Kepuasan Klien</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
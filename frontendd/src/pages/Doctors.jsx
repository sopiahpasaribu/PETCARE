import React from 'react';
import { Link } from 'react-router-dom';

function Doctors() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Ahmad Wijaya",
      specialty: "Dokter Hewan Umum",
      experience: "10 tahun",
      education: "Drh., Universitas Indonesia",
      image: "👨‍⚕️"
    },
    {
      id: 2,
      name: "Dr. Siti Rahayu",
      specialty: "Dokter Bedah Hewan",
      experience: "8 tahun",
      education: "Drh., IPB University",
      image: "👩‍⚕️"
    },
    {
      id: 3,
      name: "Dr. Budi Santoso",
      specialty: "Dokter Gigi Hewan",
      experience: "12 tahun",
      education: "Drh., Universitas Gadjah Mada",
      image: "👨‍⚕️"
    },
    {
      id: 4,
      name: "Dr. Maya Indah",
      specialty: "Dermatologi Hewan",
      experience: "7 tahun",
      education: "Drh., Universitas Airlangga",
      image: "👩‍⚕️"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Dokter Hewan Kami
        </h3>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Tim dokter hewan profesional kami siap memberikan perawatan terbaik untuk hewan peliharaan kesayangan Anda.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-6xl mb-4">{doctor.image}</div>
              <h2 className="text-xl font-semibold mb-2">{doctor.name}</h2>
              <p className="text-orange-500 font-medium mb-2">{doctor.specialty}</p>
              <p className="text-gray-600 mb-2">{doctor.education}</p>
              <p className="text-gray-500 text-sm mb-4">Pengalaman: {doctor.experience}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-center mb-6">Jadwal Praktik Dokter</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-orange-100">
                  <th className="py-3 px-4 text-left">Hari</th>
                  <th className="py-3 px-4 text-left">Waktu</th>
                  <th className="py-3 px-4 text-left">Dokter Jaga</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3 px-4">Senin - Jumat</td>
                  <td className="py-3 px-4">08:00 - 16:00</td>
                  <td className="py-3 px-4">Dr. Ahmad Wijaya</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4">Sabtu</td>
                  <td className="py-3 px-4">09:00 - 15:00</td>
                  <td className="py-3 px-4">Dr. Budi Santoso, Dr. Maya Indah</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Minggu</td>
                  <td className="py-3 px-4">10:00 - 14:00</td>
                  <td className="py-3 px-4">Dr. Siti Rahayu</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-600 text-sm mt-4 text-center">
            * Untuk layanan darurat 24 jam, silakan hubungi kami di +62 21 1234 5678
          </p>
        </div>
      </div>
    </div>
  );
}

export default Doctors;
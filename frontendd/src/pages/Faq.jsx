import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Faq() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const faqs = [
        {
            question: "Bagaimana cara memesan layanan PetCare dan membayarnya nanti?",
            answer: "Untuk memesan layanan PetCare, pilih layanan yang Anda inginkan, tentukan tanggal dan waktu janji temu, lalu klik tombol 'Booking Sekarang'. Sistem akan menyimpan reservasi Anda dengan status pending, sehingga Anda dapat membayar nanti sebelum layanan diberikan. Setelah booking dibuat, Anda akan menerima konfirmasi dan petunjuk pembayaran."
        }
        ,
        {
            question: "Apa saja layanan yang ditawarkan PetCare?",
            answer: "Kami menawarkan berbagai layanan termasuk perawatan harian, konsultasi kesehatan, grooming profesional, layanan darurat 24/7, penitipan hewan, dan pet shop untuk kebutuhan hewan peliharaan Anda."
        },
        {
            question: "Bagaimana cara membuat janji temu?",
            answer: "Anda dapat membuat janji temu dengan menghubungi kami melalui telepon di +62 21 1234 5678 atau melalui WhatsApp di nomor yang sama. Anda juga bisa datang langsung ke klinik kami selama jam operasional atau membuat janji melalui website kami jika sudah terdaftar sebagai member."
        },
        {
            question: "Apakah PetCare melayani hewan peliharaan semua jenis?",
            answer: "Ya, kami melayani berbagai jenis hewan peliharaan termasuk kucing, anjing, kelinci. Tim dokter kami memiliki spesialisasi untuk menangani berbagai jenis hewan. Silakan hubungi kami terlebih dahulu untuk hewan eksotis tertentu."
        },
        {
            question: "Berapa biaya konsultasi dengan dokter hewan?",
            answer: "Biaya konsultasi dimulai dari Rp 100.000, tergantung pada jenis perawatan dan kondisi hewan. Untuk informasi detail mengenai biaya, silakan hubungi kami atau kunjungi klinik kami untuk konsultasi lebih lanjut. Kami juga menyediakan paket perawatan berkala dengan harga khusus."
        },
        {
            question: "Apakah PetCare menyediakan layanan darurat?",
            answer: "Ya, kami menyediakan layanan darurat 24 jam untuk menangani keadaan darurat kesehatan hewan peliharaan. Anda dapat menghubungi kami kapan saja melalui telepon darurat +62 21 1234 5678. Tim dokter jaga kami siap merespons keadaan darurat kapan pun dibutuhkan."
        },
        {
            question: "Bagaimana cara mendaftar sebagai member PetCare?",
            answer: "Anda dapat mendaftar sebagai member dengan mengunjungi klinik kami dan mengisi formulir pendaftaran, atau mendaftar melalui website kami dengan klik tombol 'Daftar' di pojok kanan atas. Keanggotaan memberikan Anda akses ke diskon khusus, reminder vaksin, dan fasilitas lainnya."
        },
        {
            question: "Apakah PetCare menyediakan layanan home visit?",
            answer: "Ya, kami menyediakan layanan home visit untuk konsultasi dasar dan vaksinasi dengan biaya tambahan tergantung jarak lokasi. Layanan home visit harus dipesan minimal 24 jam sebelumnya. Untuk informasi lebih lanjut, silakan hubungi customer service kami."
        },
        {
            question: "Bagaimana sistem pembayaran di PetCare?",
            answer: "Kami menerima pembayaran tunai, transfer bank, serta pembayaran digital melalui GoPay, OVO, dan Dana. Untuk member, kami juga menyediakan sistem pembayaran nanti melalui invoice yang dapat dibayar dalam waktu 7 hari setelah perawatan."
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white pt-16">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
                    Pertanyaan yang Sering Diajukan
                </h1>
                <p className="text-center text-gray-600 mb-12">
                    Temukan jawaban atas pertanyaan-pertanyaan umum tentang layanan kami. Jika Anda tidak menemukan jawaban yang dicari, jangan ragu untuk menghubungi kami.
                </p>

                <div className="space-y-4 mb-12">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <button
                                className="w-full px-6 py-4 text-left focus:outline-none"
                                onClick={() => toggleAccordion(index)}
                            >
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-gray-800">{faq.question}</span>
                                    <span className="text-orange-500 text-xl">
                                        {activeIndex === index ? '−' : '+'}
                                    </span>
                                </div>
                            </button>
                            {activeIndex === index && (
                                <div className="px-6 py-4 bg-orange-50">
                                    <p className="text-gray-600">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="bg-orange-100 rounded-lg p-8 text-center">
                    <h2 className="text-2xl font-semibold mb-4">Masih ada pertanyaan?</h2>
                    <p className="text-gray-600 mb-6">
                        Tim customer service kami siap membantu menjawab semua pertanyaan Anda mengenai layanan dan perawatan hewan peliharaan.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Faq;
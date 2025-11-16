import NumberConverterForm from '../components/NumberConverterForm';

export default function ConverterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Konversi Sistem Bilangan
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Konversi angka antara sistem Biner, Desimal, Oktal, dan Heksadesimal dengan mudah
          </p>
        </div>

        <NumberConverterForm />

        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            ← Kembali ke Beranda
          </a>
        </div>
      </div>
    </div>
  );
}

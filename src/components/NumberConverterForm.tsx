import { useState, useEffect } from 'react';
import {
  NumberSystem,
  ConversionResult,
  convertNumber,
  validateInput,
  getSystemDisplayName,
  getSystemExample,
} from '../utils/numberConverter';

export default function NumberConverterForm() {
  const [inputSystem, setInputSystem] = useState<NumberSystem>('decimal');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState('');

  const systems: NumberSystem[] = ['binary', 'decimal', 'octal', 'hexadecimal'];

  useEffect(() => {
    if (inputValue.trim() === '') {
      setResult(null);
      setError('');
      return;
    }

    if (!validateInput(inputValue, inputSystem)) {
      setError(`Input tidak valid untuk sistem ${getSystemDisplayName(inputSystem)}`);
      setResult(null);
      return;
    }

    const conversionResult = convertNumber(inputValue, inputSystem);
    if (conversionResult) {
      setResult(conversionResult);
      setError('');
    } else {
      setError('Konversi gagal. Pastikan input valid.');
      setResult(null);
    }
  }, [inputValue, inputSystem]);

  const handleSystemChange = (system: NumberSystem) => {
    setInputSystem(system);
    setInputValue('');
    setResult(null);
    setError('');
  };

  const getOtherSystems = (): NumberSystem[] => {
    return systems.filter((s) => s !== inputSystem);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Program Konversi Sistem Bilangan
        </h2>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pilih Sistem Bilangan Input:
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {systems.map((system) => (
              <button
                key={system}
                onClick={() => handleSystemChange(system)}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  inputSystem === system
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {system === 'binary' && 'Biner'}
                {system === 'decimal' && 'Desimal'}
                {system === 'octal' && 'Oktal'}
                {system === 'hexadecimal' && 'Heksadesimal'}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Masukkan Angka ({getSystemDisplayName(inputSystem)}):
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`Contoh: ${getSystemExample(inputSystem)}`}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          />
          <p className="mt-2 text-sm text-gray-500">
            {inputSystem === 'binary' && 'Hanya angka 0 dan 1'}
            {inputSystem === 'decimal' && 'Angka 0-9'}
            {inputSystem === 'octal' && 'Angka 0-7'}
            {inputSystem === 'hexadecimal' && 'Angka 0-9 dan huruf A-F'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {result && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Hasil Konversi:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {getOtherSystems().map((system) => (
                <div
                  key={system}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-lg border border-blue-200"
                >
                  <h4 className="text-sm font-medium text-gray-600 mb-2">
                    {system === 'binary' && 'Biner (Base 2)'}
                    {system === 'decimal' && 'Desimal (Base 10)'}
                    {system === 'octal' && 'Oktal (Base 8)'}
                    {system === 'hexadecimal' && 'Heksadesimal (Base 16)'}
                  </h4>
                  <p className="text-2xl font-bold text-blue-700 break-all">
                    {result[system]}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                Semua Representasi:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="font-medium text-gray-600">Biner:</span>{' '}
                  <span className="text-gray-800">{result.binary}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Desimal:</span>{' '}
                  <span className="text-gray-800">{result.decimal}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Oktal:</span>{' '}
                  <span className="text-gray-800">{result.octal}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Heksadesimal:</span>{' '}
                  <span className="text-gray-800">{result.hexadecimal}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Tentang Sistem Bilangan:
        </h3>
        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <strong>Biner (Base 2):</strong> Menggunakan digit 0 dan 1. Digunakan dalam komputer.
          </p>
          <p>
            <strong>Desimal (Base 10):</strong> Sistem bilangan yang kita gunakan sehari-hari (0-9).
          </p>
          <p>
            <strong>Oktal (Base 8):</strong> Menggunakan digit 0-7. Sering digunakan dalam pemrograman.
          </p>
          <p>
            <strong>Heksadesimal (Base 16):</strong> Menggunakan 0-9 dan A-F. Digunakan untuk representasi warna, alamat memori, dll.
          </p>
        </div>
      </div>
    </div>
  );
}

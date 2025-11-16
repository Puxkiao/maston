#!/usr/bin/env node

import * as readline from 'readline';

type NumberSystem = 'binary' | 'decimal' | 'octal' | 'hexadecimal';

interface ConversionResult {
  binary: string;
  decimal: string;
  octal: string;
  hexadecimal: string;
}

function validateInput(value: string, system: NumberSystem): boolean {
  if (!value || value.trim() === '') return false;

  const trimmedValue = value.trim();

  switch (system) {
    case 'binary':
      return /^[01]+$/.test(trimmedValue);
    case 'decimal':
      return /^-?\d+$/.test(trimmedValue);
    case 'octal':
      return /^[0-7]+$/.test(trimmedValue);
    case 'hexadecimal':
      return /^[0-9A-Fa-f]+$/.test(trimmedValue);
    default:
      return false;
  }
}

function toDecimal(value: string, system: NumberSystem): number {
  const trimmedValue = value.trim();

  switch (system) {
    case 'binary':
      return parseInt(trimmedValue, 2);
    case 'decimal':
      return parseInt(trimmedValue, 10);
    case 'octal':
      return parseInt(trimmedValue, 8);
    case 'hexadecimal':
      return parseInt(trimmedValue, 16);
    default:
      throw new Error('Invalid number system');
  }
}

function fromDecimal(decimal: number): ConversionResult {
  return {
    binary: decimal.toString(2),
    decimal: decimal.toString(10),
    octal: decimal.toString(8),
    hexadecimal: decimal.toString(16).toUpperCase(),
  };
}

function convertNumber(
  value: string,
  fromSystem: NumberSystem
): ConversionResult | null {
  if (!validateInput(value, fromSystem)) {
    return null;
  }

  try {
    const decimalValue = toDecimal(value, fromSystem);
    
    if (isNaN(decimalValue) || !isFinite(decimalValue)) {
      return null;
    }

    return fromDecimal(decimalValue);
  } catch (error) {
    return null;
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function printHeader() {
  console.clear();
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║       PROGRAM KONVERSI SISTEM BILANGAN                     ║');
  console.log('║       Number System Converter                              ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log();
}

function printMenu() {
  console.log('Pilih sistem bilangan input:');
  console.log('1. Biner (Binary)');
  console.log('2. Desimal (Decimal)');
  console.log('3. Oktal (Octal)');
  console.log('4. Heksadesimal (Hexadecimal)');
  console.log('5. Keluar (Exit)');
  console.log();
}

function getSystemFromChoice(choice: string): NumberSystem | null {
  switch (choice) {
    case '1':
      return 'binary';
    case '2':
      return 'decimal';
    case '3':
      return 'octal';
    case '4':
      return 'hexadecimal';
    default:
      return null;
  }
}

function getSystemName(system: NumberSystem): string {
  const names: Record<NumberSystem, string> = {
    binary: 'Biner (Binary)',
    decimal: 'Desimal (Decimal)',
    octal: 'Oktal (Octal)',
    hexadecimal: 'Heksadesimal (Hexadecimal)',
  };
  return names[system];
}

function getSystemHint(system: NumberSystem): string {
  const hints: Record<NumberSystem, string> = {
    binary: 'Hanya angka 0 dan 1',
    decimal: 'Angka 0-9',
    octal: 'Angka 0-7',
    hexadecimal: 'Angka 0-9 dan huruf A-F',
  };
  return hints[system];
}

function printResult(result: ConversionResult, inputSystem: NumberSystem) {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║                    HASIL KONVERSI                          ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log();
  
  if (inputSystem !== 'binary') {
    console.log(`  Biner (Binary)         : ${result.binary}`);
  }
  if (inputSystem !== 'decimal') {
    console.log(`  Desimal (Decimal)      : ${result.decimal}`);
  }
  if (inputSystem !== 'octal') {
    console.log(`  Oktal (Octal)          : ${result.octal}`);
  }
  if (inputSystem !== 'hexadecimal') {
    console.log(`  Heksadesimal (Hex)     : ${result.hexadecimal}`);
  }
  
  console.log('\n────────────────────────────────────────────────────────────');
  console.log('  Semua Representasi:');
  console.log(`  Binary      : ${result.binary}`);
  console.log(`  Decimal     : ${result.decimal}`);
  console.log(`  Octal       : ${result.octal}`);
  console.log(`  Hexadecimal : ${result.hexadecimal}`);
  console.log('────────────────────────────────────────────────────────────\n');
}

function askQuestion(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

async function processConversion(system: NumberSystem) {
  console.log(`\nSistem bilangan dipilih: ${getSystemName(system)}`);
  console.log(`Hint: ${getSystemHint(system)}`);
  console.log();

  const input = await askQuestion('Masukkan angka: ');

  if (!validateInput(input, system)) {
    console.log('\n❌ ERROR: Input tidak valid untuk sistem bilangan yang dipilih!');
    console.log(`   ${getSystemHint(system)}`);
  } else {
    const result = convertNumber(input, system);
    if (result) {
      printResult(result, system);
    } else {
      console.log('\n❌ ERROR: Konversi gagal. Pastikan input valid.');
    }
  }

  console.log();
  const continueChoice = await askQuestion('Konversi lagi? (y/n): ');
  
  if (continueChoice.toLowerCase() === 'y' || continueChoice.toLowerCase() === 'yes') {
    await main();
  } else {
    console.log('\nTerima kasih telah menggunakan program ini!');
    console.log('Program dibuat untuk tugas konversi sistem bilangan.\n');
    rl.close();
    process.exit(0);
  }
}

async function main() {
  printHeader();
  printMenu();

  const choice = await askQuestion('Pilihan Anda (1-5): ');

  if (choice === '5') {
    console.log('\nTerima kasih telah menggunakan program ini!');
    console.log('Program dibuat untuk tugas konversi sistem bilangan.\n');
    rl.close();
    process.exit(0);
  }

  const system = getSystemFromChoice(choice);

  if (!system) {
    console.log('\n❌ Pilihan tidak valid! Silakan pilih 1-5.');
    await new Promise(resolve => setTimeout(resolve, 2000));
    await main();
  } else {
    await processConversion(system);
  }
}

main().catch((error) => {
  console.error('Error:', error);
  rl.close();
  process.exit(1);
});

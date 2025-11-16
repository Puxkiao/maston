export type NumberSystem = 'binary' | 'decimal' | 'octal' | 'hexadecimal';

export interface ConversionResult {
  binary: string;
  decimal: string;
  octal: string;
  hexadecimal: string;
}

/**
 * Validates if the input is valid for the given number system
 */
export function validateInput(value: string, system: NumberSystem): boolean {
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

/**
 * Converts input from any number system to decimal
 */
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

/**
 * Converts a decimal number to all other number systems
 */
function fromDecimal(decimal: number): ConversionResult {
  return {
    binary: decimal.toString(2),
    decimal: decimal.toString(10),
    octal: decimal.toString(8),
    hexadecimal: decimal.toString(16).toUpperCase(),
  };
}

/**
 * Main conversion function that converts from one system to all others
 */
export function convertNumber(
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

/**
 * Get the display name for a number system
 */
export function getSystemDisplayName(system: NumberSystem): string {
  const names: Record<NumberSystem, string> = {
    binary: 'Biner (Binary)',
    decimal: 'Desimal (Decimal)',
    octal: 'Oktal (Octal)',
    hexadecimal: 'Heksadesimal (Hexadecimal)',
  };
  return names[system];
}

/**
 * Get the base for a number system
 */
export function getSystemBase(system: NumberSystem): number {
  const bases: Record<NumberSystem, number> = {
    binary: 2,
    decimal: 10,
    octal: 8,
    hexadecimal: 16,
  };
  return bases[system];
}

/**
 * Get example input for a number system
 */
export function getSystemExample(system: NumberSystem): string {
  const examples: Record<NumberSystem, string> = {
    binary: '1010',
    decimal: '42',
    octal: '52',
    hexadecimal: '2A',
  };
  return examples[system];
}

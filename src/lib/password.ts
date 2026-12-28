import generatePassword from "generate-password";

export type PasswordOptions = {
  length: number;
  numbers: boolean;
  symbols: boolean;
};

export const createPassword = (options: PasswordOptions): string =>
  generatePassword.generate({
    length: options.length,
    numbers: options.numbers,
    symbols: options.symbols,
    uppercase: true,
    lowercase: true,
    strict: true
  });

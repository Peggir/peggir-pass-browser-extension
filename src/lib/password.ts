import generatePassword from "generate-password";
import {z} from "zod";

export const passwordLengths = [8, 12, 16, 20, 24, 32, 64];

export const characterTypes = ["uppercase", "lowercase", "numbers", "symbols"] as const;

export type CharacterType = typeof characterTypes[number];

export type PasswordOptions = Record<CharacterType, boolean> & {
    length: number;
};

export const defaultPasswordOptions: PasswordOptions = {
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
};

export const passwordOptionsSchema: z.ZodType<PasswordOptions> = z
    .object({
        length: z.number().refine((length) => passwordLengths.includes(length)),
        uppercase: z.boolean(),
        lowercase: z.boolean(),
        numbers: z.boolean(),
        symbols: z.boolean(),
    })
    .refine((options) => characterTypes.some((type) => options[type]));

export const createPassword = (options: PasswordOptions): string =>
    generatePassword.generate({...options, strict: true});
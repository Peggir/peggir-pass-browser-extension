import {z} from "zod";

/**
 * In the future we might support other types of items, but for now it's only
 * `LoginItem`.
 */
export type SecretItem = (LoginItem) & {
    id: string;
    name: string;
    note: string;
};

export type LoginItem = {
    type: "login";
    username: string;
    password: string;
};

export const secretItemSchema: z.ZodType<SecretItem> = z.object({
    id: z.string(),
    type: z.enum(["login"]),
    name: z.string(),
    username: z.string(),
    password: z.string(),
    note: z.string().max(512),
});

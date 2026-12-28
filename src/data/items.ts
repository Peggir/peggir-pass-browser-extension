import {z} from "zod";
import type {IntlShape} from "react-intl";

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

export const loginItemMaxLengths = {
    name: 64,
    username: 254,
    password: 128,
    note: 512,
};

export const secretItemSchema: z.ZodType<SecretItem> = z.object({
    id: z.string(),
    type: z.enum(["login"]),
    name: z.string(),
    username: z.string(),
    password: z.string(),
    note: z.string().max(loginItemMaxLengths.note),
});

export type ItemFormValues = Pick<SecretItem, "name" | "username" | "password" | "note"> & {
    projectId: string;
};

export const itemFormSchema = (intl: IntlShape) => {
    const tooLong = (max: number): string => intl.formatMessage({id: "too-long"}, {max});

    return z.object({
        projectId: z.string().min(1, intl.formatMessage({id: "select-project.required"})),
        name: z.string()
            .trim()
            .min(1, intl.formatMessage({id: "enter-item-name"}))
            .max(loginItemMaxLengths.name, tooLong(loginItemMaxLengths.name)),
        username: z.string()
            .trim()
            .min(1, intl.formatMessage({id: "enter-username"}))
            .max(loginItemMaxLengths.username, tooLong(loginItemMaxLengths.username)),
        password: z.string()
            .min(1, intl.formatMessage({id: "enter-password"}))
            .max(loginItemMaxLengths.password, tooLong(loginItemMaxLengths.password)),
        note: z.string()
            .max(loginItemMaxLengths.note, tooLong(loginItemMaxLengths.note))
            .trim(),
    });
};

export const toItemFormValues = (projectId: string, item?: SecretItem): ItemFormValues => ({
    projectId,
    name: item?.name ?? "",
    username: item?.username ?? "",
    password: item?.password ?? "",
    note: item?.note ?? "",
});

import {DetectionMode, detectionModes, DetectionRule, detectionRuleSchema} from "@data/detectionRule";
import {loginItemMaxLengths, SecretItem, secretItemSchema} from "@data/items";
import {z} from "zod";
import isValidRegex from "@lib/isValidRegex";
import {IntlShape} from "react-intl";

export type Project = {
    id: string,
    name: string,
    iconSvg: string | null,
    detections: DetectionRule[],
    items: SecretItem[],
};

export const projectSchema: z.ZodType<Project> = z.object({
    id: z.string(),
    name: z.string().min(1),
    iconSvg: z.string().nullable(),
    detections: z.array(detectionRuleSchema),
    items: z.array(secretItemSchema),
});

const emptyRuleMessages: Record<DetectionMode, string> = {
    "title-contains": "enter-text-or-remove-rule",
    "title-regex": "enter-regex-or-remove-rule",
    "url-contains": "enter-url-or-remove-rule",
};

const ruleSchema = (intl: IntlShape) => z
    .object({
        id: z.string(),
        mode: z.enum(detectionModes),
        value: z.string(),
    })
    .superRefine(({mode, value}, context) => {
        if (value.trim() === "") {
            context.addIssue({
                code: "custom",
                path: ["value"],
                message: intl.formatMessage({id: emptyRuleMessages[mode]}),
            });
        } else if (mode === "title-regex" && !isValidRegex(value)) {
            context.addIssue({
                code: "custom",
                path: ["value"],
                message: intl.formatMessage({id: "invalid-js-regex"}),
            });
        }
    });
export type ProjectFormValues = Pick<Project, "name" | "iconSvg" | "detections">;

export const projectFormSchema = (intl: IntlShape) => z.object({
    name: z.string()
        .trim()
        .min(1, intl.formatMessage({id: "enter-project-name"}))
        .max(loginItemMaxLengths.name, intl.formatMessage({id: "too-long"}, {max: loginItemMaxLengths.name})),
    iconSvg: z.string().nullable(),
    detections: z.array(ruleSchema(intl)),
});


export const toFormValues = (project?: Project): ProjectFormValues => ({
    name: project?.name ?? "",
    iconSvg: project?.iconSvg || null,
    detections: project?.detections ?? [],
});
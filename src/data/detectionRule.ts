import {z} from "zod";

export type DetectionMode = "title-contains" | "title-regex" | "url-contains";
export const detectionModes: DetectionMode[] = ["title-contains", "title-regex", "url-contains"] as const;

export type DetectionRule = {
    id: string;
    mode: DetectionMode;
    value: string;
};

export const detectionRuleSchema: z.ZodType<DetectionRule> = z.object({
    id: z.string(),
    mode: z.enum(detectionModes),
    value: z.string(),
});
import {z} from "zod";

export type DetectionRule = {
    id: string;
    mode: "contains" | "regex";
    value: string;
};

export const detectionRuleSchema: z.ZodType<DetectionRule> = z.object({
    id: z.string(),
    mode: z.enum(["contains", "regex"]),
    value: z.string(),
});


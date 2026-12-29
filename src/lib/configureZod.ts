import {z} from "zod";

/**
 * Zod uses eval to go faster, but Chrome does not allow that in extensions.
 * Import this file before anything that creates a schema.
 */
z.config({jitless: true});

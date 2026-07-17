// SPDX-License-Identifier: Apache-2.0

import { z } from "zod";

export const GLIDERS = ["ASK-13", "ASK-21B", "K8"];

export const gliderTypeSchema = z.enum(GLIDERS);

export type TGlider = z.infer<typeof gliderTypeSchema>;

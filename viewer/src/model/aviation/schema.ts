// SPDX-License-Identifier: Apache-2.0

import { z } from "zod";

export const GLIDERS_DICTIONARY: Record<(typeof GLIDERS)[number], string> = {
  ASK13: "ASK 13",
  ASK21B: "ASK 21B",
  K8: "K8",
  LS10st: "LS10-st",
};

export const GLIDERS = ["ASK13", "ASK21B", "K8", "LS10st"];

export const gliderTypeSchema = z.enum(GLIDERS).optional();

export type TGlider = z.infer<typeof gliderTypeSchema>;

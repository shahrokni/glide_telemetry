// SPDX-License-Identifier: Apache-2.0

import { z } from "zod";
import { locationSchema } from "../general/schema";
import { gliderTypeSchema } from "../aviation";
import type { Entity } from "../base";

export const projectSchema = z.object({
  title: z.string().min(1, "Project name is required"),
  pilotName: z.string().min(1, "Pilot name is required"),
  date: z.date().optional(),
  glider: gliderTypeSchema,
  desc: z.string().optional(),
  loc: locationSchema.optional(),
  igc: z.string(),
});

export type Project = z.infer<typeof projectSchema> & Entity;

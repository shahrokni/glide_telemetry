// SPDX-License-Identifier: Apache-2.0

import { z } from "zod";

export const entitySchema = z.object({
  id: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type Entity = z.infer<typeof entitySchema>;

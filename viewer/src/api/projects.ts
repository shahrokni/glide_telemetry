// SPDX-License-Identifier: Apache-2.0

import { projectSchema, type Project } from "../model";

export type TProjectPayload = Pick<
  Project,
  "title" | "pilotName" | "igc" | "desc" | "glider"
>;

export const createProject = async (
  payload: TProjectPayload,
): Promise<Project> => {
  const formData = new FormData();

  for (const key in payload) {
    const value = payload[key as keyof TProjectPayload];
    if (!value) continue;
    formData.append(key, value);
  }

  const response = await fetch("/api/projects", {
    method: "POST",
    body: formData,
  });
  const responseBody: Project = await response.json();

  if (!response.ok) {
    throw new Error("Could not create project");
  }

  return projectSchema.parse(responseBody);
};

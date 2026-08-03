// SPDX-License-Identifier: Apache-2.0

import { projectSchema, type Project } from "../model";

export type TProjectPayload = Pick<Project, "title" | "pilot" | "igc" | "desc">;
export type TProjectResponse = Project;

export const createProject = async (
  payload: TProjectPayload,
): Promise<Project> => {
  const response = await fetch("/api/v1/projects", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Could not create project: ${response.status} ${errorBody}`,
    );
  }

  const responseBody: TProjectResponse = await response.json();
  return projectSchema.parse(responseBody);
};

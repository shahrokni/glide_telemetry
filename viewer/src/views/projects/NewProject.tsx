// SPDX-License-Identifier: Apache-2.0

import { useCallback, useState, type ReactElement } from "react";
import { SubHeader } from "../../components";
import CreateNewFolderIcon from "@mui/icons-material/CreateNewFolder";
import { Box, Button, Divider, TextField } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import { projectSchema, type Project } from "../../model";
import { useCreateProject } from "../../hooks/projects";
import type { TProjectPayload } from "../../api";

export const NewProject = (): ReactElement => {
  const [newProject, setNewProject] = useState<Partial<Project>>({});
  const createProject = useCreateProject();

  const submit = useCallback(() => {
    const payload = projectSchema.safeParse(newProject);
    if (payload.error?.issues) {
      console.log(payload.error?.issues);
      return;
    }
    createProject.mutate(newProject as TProjectPayload);
  }, [newProject]);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const content = await file.text();
    setNewProject((prev) => ({ ...prev, igc: content }));
  };

  return (
    <Box sx={{ flex: 1, flexDirection: "column" }}>
      <SubHeader title="New Project" icon={<CreateNewFolderIcon />} />
      <Box sx={{ p: 2 }}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <TextField
            required
            label="Project Name"
            placeholder="Happy Landing"
            fullWidth
            onChange={(e) => {
              setNewProject((prev) => ({ ...prev, title: e.target.value }));
            }}
          />
          <Divider sx={{ p: 2 }} />
          <Button
            endIcon={<UploadFileIcon />}
            fullWidth
            component="label"
            variant="outlined"
          >
            Select IGC File
            <input
              hidden
              type="file"
              accept=".igc"
              onChange={handleFileChange}
            />
          </Button>
          <Divider sx={{ p: 2 }} />
          <TextField label="Description" multiline rows={5} fullWidth />
          <Divider sx={{ p: 2 }} />
          <Button
            fullWidth
            type="submit"
            variant="contained"
            startIcon={<SaveOutlinedIcon />}
          >
            Save
          </Button>
        </form>
      </Box>
    </Box>
  );
};

// SPDX-License-Identifier: Apache-2.0

import type { ReactElement } from "react";
import SubHeader from "../../components/SubHeader";
import CreateNewFolderIcon from "@mui/icons-material/CreateNewFolder";
import { Box, Button, Divider, TextField } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";

export const NewProject = (): ReactElement => {
  return (
    <Box sx={{ flex: 1, flexDirection: "column" }}>
      <SubHeader title="New Project" icon={<CreateNewFolderIcon />} />
      <Box sx={{ p: 2 }}>
        <form>
          <TextField
            required
            id="outlined-required"
            label="Project Name"
            placeholder="Happy Landing"
            fullWidth
          />
          <Divider sx={{ p: 2 }} />
          <TextField
            required
            id="outlined-required"
            label="Pilot Name"
            placeholder="John Doe"
            fullWidth
          />
          <Divider sx={{ p: 2 }} />
          <Button
            endIcon={<UploadFileIcon />}
            fullWidth
            component="label"
            variant="outlined"
          >
            Select IGC File
            <input hidden type="file" accept=".igc" onChange={() => {}} />
          </Button>
          <Divider sx={{ p: 2 }} />
          <TextField
            disabled
            required
            id="outlined-required"
            label="Glider Type"
            placeholder="ASK-13"
            fullWidth
          />
          <Divider sx={{ p: 2 }} />
          <DateTimePicker
            disabled
            slotProps={{
              textField: {
                fullWidth: true,
              },
            }}
            label="Basic date time picker"
          />
          <Divider sx={{ p: 2 }} />
          <Box
            sx={{
              display: "flex",
              gap: 2,
              width: "100%",
            }}
          >
            <TextField
              disabled
              label="Latitude"
              fullWidth
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
              sx={{ flex: 1 }}
            />

            <TextField
              disabled
              label="Longitude"
              fullWidth
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
              sx={{ flex: 1 }}
            />
          </Box>
          <Divider sx={{ p: 2 }} />
          <TextField label="Description" multiline rows={5} fullWidth />
          <Divider sx={{ p: 2 }} />
          <Button
            fullWidth
            type="submit"
            variant="contained"
            startIcon={<SaveOutlinedIcon />}
          >
            Save Project
          </Button>
        </form>
      </Box>
    </Box>
  );
};

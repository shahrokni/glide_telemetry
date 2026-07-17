// SPDX-License-Identifier: Apache-2.0

import { Box, TextField } from "@mui/material";
import type { ReactElement } from "react";

export interface ILocation {
  disabled: boolean;
  lat: number;
  long: number;
}

export const Location = (props: ILocation): ReactElement => {
  const { disabled, lat, long } = props;

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        width: "100%",
      }}
    >
      <TextField
        disabled={disabled}
        value={lat}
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
        disabled={disabled}
        value={long}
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
  );
};

// SPDX-License-Identifier: Apache-2.0

import type { ReactElement } from "react";
import { AppBar, Box, Toolbar, Typography } from "@mui/material";
import FlightIcon from "@mui/icons-material/Flight";

export const MainHeader = (): ReactElement => {
  return (
    <AppBar
      position="static"
      color="transparent"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar
        variant="dense"
        sx={{
          minHeight: 40,
          px: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <FlightIcon
            sx={{
              fontSize: 18,
              color: "text.secondary",
            }}
          />

          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              letterSpacing: 0.5,
              lineHeight: 1,
            }}
          >
            GLIDE CINEMATIC
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

// SPDX-License-Identifier: Apache-2.0

import { Box, Typography } from "@mui/material";
import type { ReactElement } from "react";

export interface IProps {
  title: string;
  icon?: ReactElement;
}

export const SubHeader = ({ title, icon }: IProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        minHeight: 36,
        px: 2,
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      {icon && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "text.secondary",
            "& svg": {
              fontSize: 18,
              display: "block",
              transform: "translateY(-3px)",
            },
          }}
        >
          {icon}
        </Box>
      )}

      <Typography
        variant="subtitle2"
        sx={{
          fontWeight: 600,
          letterSpacing: 0.4,
          lineHeight: 1,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
};

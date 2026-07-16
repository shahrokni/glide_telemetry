// SPDX-License-Identifier: Apache-2.0

import type { JSX } from "@emotion/react/jsx-runtime";
import { Box, Divider } from "@mui/material";
import { NewProject } from "./NewProject";
import { SearchProjects } from "./SearchProjects";

export const Projects = (): JSX.Element => {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          flex: 3,
          p: 2,
          overflow: "auto",
        }}
      >
        <NewProject />
      </Box>

      <Divider orientation="vertical" flexItem />

      <Box
        sx={{
          flex: 7,
          p: 2,
          overflow: "auto",
        }}
      >
        <SearchProjects />
      </Box>
    </Box>
  );
};

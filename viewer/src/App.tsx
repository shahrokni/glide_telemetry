// SPDX-License-Identifier: Apache-2.0

import { Box, Typography } from "@mui/material";
import type { ReactElement } from "react";
import { MainHeader } from "./components";
import Projects from "./views/projects";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App(): ReactElement {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <Box
        id="main-container"
        sx={{ display: "flex", flexDirection: "column", height: "100vh" }}
      >
        <MainHeader />
        <Box
          id="workspace"
          sx={{
            flex: 1,
          }}
        >
          <Projects />
        </Box>
        {/* Status Bar */}
        <Box
          sx={{
            height: 28,
            px: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Ready
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Glide Cinematic v0.1.0
          </Typography>
        </Box>
      </Box>
    </QueryClientProvider>
  );
}

export default App;

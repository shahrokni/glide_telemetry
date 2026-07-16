// SPDX-License-Identifier: Apache-2.0

import type { ReactElement } from "react";
import SubHeader from "../../components/SubHeader";
import PageviewIcon from "@mui/icons-material/Pageview";

export const SearchProjects = (): ReactElement => {
  return (
    <>
      <SubHeader title="Find Projects" icon={<PageviewIcon />} />
    </>
  );
};

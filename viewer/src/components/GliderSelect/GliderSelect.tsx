// SPDX-License-Identifier: Apache-2.0

import type { ReactElement } from "react";
import { GLIDERS, type TGlider } from "../../model";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

export interface IGliderSelect {
  value?: TGlider;
  disabled?: boolean;
  required?: boolean;
  onChange: (glider: TGlider) => void;
}

export const GliderSelect = (props: IGliderSelect): ReactElement => {
  const { disabled, required, value, onChange } = props;
  return (
    <FormControl fullWidth>
      <InputLabel>Glider Type</InputLabel>
      <Select
        disabled={disabled}
        required={required}
        value={value ?? "ASK-13"}
        label="Glider Type"
        onChange={(e) => {
          onChange(e.target.value);
        }}
      >
        {GLIDERS.map((g) => (
          <MenuItem value={g}>{g}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Guia } from "../types";

interface GuidesState {
  guias: Guia[];
}

const initialState: GuidesState = {
  guias: [],
};

const guidesSlice = createSlice({
  name: "guides",
  initialState,
  reducers: {
    addGuide: (state, action: PayloadAction<Guia>) => {
      state.guias.push(action.payload);
    },
    updateGuideStatus: (
      state,
      action: PayloadAction<{ index: number; nuevoEstado: Guia["estado"] }>,
    ) => {
      const { index, nuevoEstado } = action.payload;
      const guia = state.guias[index];

      if (guia && guia.estado !== nuevoEstado) {
        guia.estado = nuevoEstado;
        const fechaHora = new Date().toLocaleString();
        guia.historialEstado.push({ estado: nuevoEstado, fechaHora });
      }
    },
  },
});

export const { addGuide, updateGuideStatus } = guidesSlice.actions;
export default guidesSlice.reducer;

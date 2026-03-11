import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { StudentType } from "@/@types";

interface DebtState {
  debtors: StudentType[];
}

const initialState: DebtState = {
  debtors: [],
};

const debtSlice = createSlice({
  name: "debt",
  initialState,
  reducers: {
    addDebtor: (state, action: PayloadAction<StudentType>) => {
      const exists = state.debtors.find((s) => s.id === action.payload.id);
      if (!exists) {
        state.debtors.push(action.payload);
      }
    },
    removeDebtor: (state, action: PayloadAction<number>) => {
      state.debtors = state.debtors.filter((s) => s.id !== action.payload);
    },
  },
});

export const { addDebtor, removeDebtor } = debtSlice.actions;
export default debtSlice.reducer;

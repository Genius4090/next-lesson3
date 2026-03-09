import { configureStore } from "@reduxjs/toolkit";
import { DebtSlicer } from "./DebtSlicer";


export const store = configureStore({
    reducer: {
        debt: DebtSlicer.reducer
    }
})
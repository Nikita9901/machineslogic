import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./reducers";
import { setLocalStorage } from "../utils/localStorage.ts";

const store = configureStore({
    reducer: rootReducer,
});

store.subscribe(() => {
    const state = store.getState();
    setLocalStorage("machines", state.machineReducer);
    setLocalStorage("machineObjects", state.machineObjectReducer);
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
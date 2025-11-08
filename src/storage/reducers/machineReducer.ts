import {
    ADD_MACHINE,
    REMOVE_MACHINE,
    UPDATE_MACHINE
} from "../actionTypes";
import {getLocalStorage} from "../../utils/localStorage.ts";
import type {MachineType} from "../../types.ts";

type Action = {
    type: typeof ADD_MACHINE | typeof UPDATE_MACHINE;
    payload: MachineType;
} | {
    type: typeof REMOVE_MACHINE;
    payload: string;
}

function safeGetMachines(): MachineType[] {
    const data = getLocalStorage("machines");
    return Array.isArray(data) ? data : [];
}

const initialState: MachineType[] = safeGetMachines();

const machineReducer = (state: MachineType[] = initialState, action: Action): MachineType[] => {
    switch (action.type) {
        case ADD_MACHINE:
            return [...state, action.payload];
        case REMOVE_MACHINE:
            return state.filter(machine => machine.id !== action.payload);
        case UPDATE_MACHINE:
            return state.map(machine =>
                machine.id === action.payload.id ? { ...machine, ...action.payload } : machine
            );
        default:
            return state;
    }
};

export default machineReducer;

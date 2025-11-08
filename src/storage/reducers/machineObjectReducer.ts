import {
    ADD_MACHINE_OBJECT,
    REMOVE_MACHINE_OBJECT,
    UPDATE_MACHINE_OBJECT
} from "../actionTypes";
import { getLocalStorage } from "../../utils/localStorage.ts";
import type {MachineObjectType} from "../../types.ts";

type Action = {
    type: typeof ADD_MACHINE_OBJECT | typeof UPDATE_MACHINE_OBJECT;
    payload: MachineObjectType;
} | {
    type: typeof REMOVE_MACHINE_OBJECT;
    payload: string;
}

function safeGetMachineObjects(): MachineObjectType[] {
    const data = getLocalStorage("machineObjects");
    return Array.isArray(data) ? data : [];
}

const initialState: MachineObjectType[] = safeGetMachineObjects();

const machineReducer = (
    state: MachineObjectType[] = initialState,
    action: Action
): MachineObjectType[] => {
    switch (action.type) {
        case ADD_MACHINE_OBJECT:
            return [...state, action.payload];

        case REMOVE_MACHINE_OBJECT:
            return state.filter(machine => machine.id !== action.payload);

        case UPDATE_MACHINE_OBJECT:
            return state.map(obj =>
                obj.id === action.payload.id ? { ...obj, ...action.payload } : obj
            );

        default:
            return state;
    }
};

export default machineReducer;

import type {MachineObjectType, MachineType} from "../types.ts";

export const getLocalStorage = (key: string) => {
    const data = localStorage.getItem(key);

    if (data != null) {
        return JSON.parse(data);
    }

    return {};
};

export const setLocalStorage = (key: string, data: MachineObjectType[] | MachineType[]) => {
    localStorage.setItem(key, JSON.stringify(data));
};

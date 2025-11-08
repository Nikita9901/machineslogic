import {
    ADD_MACHINE,
    ADD_MACHINE_OBJECT,
    REMOVE_MACHINE,
    REMOVE_MACHINE_OBJECT,
    UPDATE_MACHINE,
    UPDATE_MACHINE_OBJECT,
} from "../actionTypes";
import type {MachineObjectType, MachineType} from "../../types.ts";

export const setMachineToList = (machine: MachineType) => ({
    type: ADD_MACHINE,
    payload: machine,
});

export const removeMachineFromList = (machineId: string) => ({
    type: REMOVE_MACHINE,
    payload: machineId,
});

export const updateMachines = (machine: MachineType) => ({
    type: UPDATE_MACHINE,
    payload: machine,
});


export const setMachineObjectToList = (machineObject: MachineObjectType) => ({
    type: ADD_MACHINE_OBJECT,
    payload: machineObject,
});

export const removeMachineObjectFromList = (machineObjectId: string) => ({
    type: REMOVE_MACHINE_OBJECT,
    payload: machineObjectId,
});

export const updateMachineObjects = (machineObject: MachineObjectType) => ({
    type: UPDATE_MACHINE_OBJECT,
    payload: machineObject,
});
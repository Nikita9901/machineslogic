import {useSelector, useDispatch} from "react-redux";
import type {MachineObjectType, MachineType} from "../types.ts";
import {
    removeMachineFromList,
    removeMachineObjectFromList,
    setMachineObjectToList,
    setMachineToList,
    updateMachines,
    updateMachineObjects
} from "../storage/actions";

export function useMachines() {
    const machines = useSelector((state: any) => state.machineReducer) as MachineType[];
    const dispatch = useDispatch();

    const deleteMachine = (id: string) => dispatch(removeMachineFromList(id));
    const addMachine = (machine: MachineType) => dispatch(setMachineToList(machine));
    const updateMachine = (machine: MachineType) => dispatch(updateMachines(machine));


    return {
        machines,
        addMachine,
        deleteMachine,
        updateMachine
    };
}


export function useMachinesObjects() {
    const machineObjects = useSelector((state: any) => state.machineObjectReducer) as MachineObjectType[];
    const machines = useSelector((state: any) => state.machineReducer) as MachineType[];
    const dispatch = useDispatch();

    const deleteMachineObject = (id: string) => {
        machines.map((el) => el.idObject === id && dispatch(removeMachineFromList(el.id)))
        dispatch(removeMachineObjectFromList(id))
    };
    const addMachineObject = (machineObject: MachineObjectType) => dispatch(setMachineObjectToList(machineObject));
    const updateMachineObject = (machineObject: MachineObjectType) => dispatch(updateMachineObjects(machineObject));

    return {
        machineObjects,
        addMachineObject,
        deleteMachineObject,
        updateMachineObject
    };
}
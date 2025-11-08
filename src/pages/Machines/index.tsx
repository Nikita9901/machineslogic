import { useMachines, useMachinesObjects } from "../../hooks/use.tsx";
import { Box, Button } from "@mui/material";
import { useParams } from "react-router-dom";
import {MachineCard} from "./atoms.tsx";
import type {MachineType} from "../../types.ts";

function Machines() {
    const { machines, addMachine } = useMachines();
    const { machineObjects } = useMachinesObjects();
    const { objectId } = useParams();

    const machineObject = machineObjects.find(obj => obj.id === objectId);

    const filteredMachines = machines?.length ? machines?.filter(m => m.idObject === objectId) : [] as MachineType[];

    const handleAddMachine = () => {
        if (!machineObject) {
            console.warn("MachineObject not found for id:", objectId);
            return;
        }

        const newMachine = {
            id: crypto.randomUUID(),
            idObject: machineObject.id,
            ...Object.fromEntries(
                (machineObject.fields ?? []).map(field => [field.key, ""])
            ),
        };

        addMachine(newMachine);
    };

    return (
        <Box display="flex" gap="15px" flexWrap="wrap">
            {filteredMachines.map(machine => (
                <MachineCard key={machine.id} machine={machine} />
            ))}

            <Button sx={{height: '50px'}} onClick={handleAddMachine}>
                + Add Machine
            </Button>
        </Box>
    );
}

export default Machines;

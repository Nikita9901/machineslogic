import { Box, Button, Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import { useMachines, useMachinesObjects } from "../../hooks/use.tsx";
import { MachineCard } from "../Machines/atoms.tsx";

function Home() {
    const { machines, addMachine } = useMachines();
    const { machineObjects } = useMachinesObjects();

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleAddMachine = (objId: string) => {
        const machineObject = machineObjects.find(obj => obj.id === objId);
        if (!machineObject) return;

        const newMachine = {
            id: crypto.randomUUID(),
            idObject: machineObject.id,
            ...Object.fromEntries(
                (machineObject.fields ?? []).map(field => [field.key, ""])
            ),
        };

        addMachine(newMachine);
        handleClose();
    };

    return (
        <Box display="flex" gap="15px" flexWrap="wrap">
            {machines.map(machine => (
                <MachineCard key={machine.id} machine={machine} />
            ))}

            <Box>
                <Button sx={{ height: "50px" }} onClick={handleClick}>
                    + Add Machine
                </Button>
                <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
                    {machineObjects.map(obj => (
                        <MenuItem key={obj.id} onClick={() => handleAddMachine(obj.id)}>
                            {obj.title}
                        </MenuItem>
                    ))}
                </Menu>
            </Box>
        </Box>
    );
}

export default Home;

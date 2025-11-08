import {useMachinesObjects} from "../../hooks/use.tsx";
import {Box, Button} from "@mui/material";
import {ObjectCard} from "./atoms.tsx";

function Objects() {
    const { machineObjects, addMachineObject } = useMachinesObjects();
    return (
        <Box display={'flex'} gap={'15px'} flexWrap="wrap">
            {machineObjects.map((obj) => (<ObjectCard machineObject={obj}/>))}
            <Button sx={{height: '50px'}} onClick={ ()=>{
                addMachineObject({
                    id: crypto.randomUUID(),
                    type: 'Test',
                    title: 'Test Title',
                })}
            }>
                Add type
            </Button>
        </Box>
    )
}

export default Objects

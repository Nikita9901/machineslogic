import {Box, Button, Input, MenuItem, Select, type SelectChangeEvent, Typography} from "@mui/material";
import type {MachineObjectType} from "../../types.ts";
import {useMachines, useMachinesObjects} from "../../hooks/use.tsx";
import {useEffect, useRef, useState} from "react";
import {debounce} from "lodash";


export const FieldInput = ({field, machineObject, index}: {
    field: { key: string; type: string };
    machineObject: MachineObjectType;
    index: number;
}) => {
    const [valueType, setValueType] = useState(field.type);
    const [value, setValue] = useState(field.key);
    const {updateMachineObject} = useMachinesObjects();

    const debouncedUpdateRef = useRef(
        debounce((updatedFields: MachineObjectType["fields"]) => {
            updateMachineObject({...machineObject, fields: updatedFields});
        }, 200)
    );

    useEffect(() => {
        return () => {
            debouncedUpdateRef.current.cancel();
        };
    }, []);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newKey = e.target.value;
        setValue(newKey);

        const updatedFields = machineObject.fields?.map((f, i) =>
            i === index ? {...f, key: newKey} : f
        );

        debouncedUpdateRef.current(updatedFields);
    };

    const handleTypeChange = (event: SelectChangeEvent) => {
        const newType = event.target.value as string;
        setValueType(newType);

        const updatedFields = machineObject.fields?.map((f, i) =>
            i === index ? {...f, type: newType} : f
        );

        debouncedUpdateRef.current(updatedFields);
    };

    return (
        <Box display="flex" gap={1} alignItems="center">
            <Input
                placeholder="Enter field name"
                value={value}
                onChange={handleValueChange}
            />
            <Select
                value={valueType}
                onChange={handleTypeChange}
                sx={{minWidth: 120}}
                size={'small'}
            >
                <MenuItem value="date">Date</MenuItem>
                <MenuItem value="string">String</MenuItem>
                <MenuItem value="boolean">Boolean</MenuItem>
                <MenuItem value="number">Number</MenuItem>
            </Select>
        </Box>
    );
};

export const ObjectCard = ({ machineObject }: { machineObject: MachineObjectType }) => {
    const { deleteMachineObject, updateMachineObject, machineObjects } = useMachinesObjects();
    const { updateMachine, deleteMachine } = useMachines();

    const currentObject = machineObjects.find(obj => obj.id === machineObject.id) || machineObject;

    const [title, setTitle] = useState(currentObject.title);
    const [type, setType] = useState(currentObject.type);

    const debouncedUpdateRef = useRef(
        debounce((newData: Partial<MachineObjectType>) => {
            updateMachineObject({ ...currentObject, ...newData });
        }, 200)
    );

    useEffect(() => {
        return () => debouncedUpdateRef.current.cancel();
    }, []);

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setTitle(newValue);
        debouncedUpdateRef.current({ title: newValue });
    };

    const handleTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setType(newValue);
        debouncedUpdateRef.current({ type: newValue });
    };

    const handleAddField = () => {
        const newField = { id: crypto.randomUUID(), key: "", type: "string" };
        const updatedFields = [...(currentObject.fields || []), newField];
        updateMachineObject({ ...currentObject, fields: updatedFields });
    };

    const handleDeleteField = (idToDelete: string) => {
        const updatedFields = currentObject.fields?.filter(el => el.id !== idToDelete);
        updateMachineObject({ ...currentObject, fields: updatedFields });
    };

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "320px", border: "1px solid grey", borderRadius: "8px", padding: "15px" }}>
            <Box>
                <Typography fontWeight="bold">Object type</Typography>
                <Input fullWidth value={title} onChange={handleTitleChange} />
            </Box>

            <Box>
                <Typography fontWeight="bold">Object title</Typography>
                <Input fullWidth value={type} onChange={handleTypeChange} />
            </Box>

            <Box>
                <Typography fontWeight="bold" mb={1}>Fields</Typography>
                <Box display={'flex'} flexDirection={'column'} gap={'10px'}>
                    {currentObject.fields?.map((el, i) => (
                        <Box key={el.id} display="flex" alignItems="center" gap={1}>
                            <FieldInput index={i} field={el} machineObject={currentObject} />
                            <Button variant="outlined" color="error" size="small" onClick={() => handleDeleteField(el.id)}>✕</Button>
                        </Box>
                    ))}
                </Box>

                <Button sx={{ mt: 1 }} variant="outlined" onClick={handleAddField}>+ Add field</Button>
            </Box>

            <Button color="error" variant="contained" onClick={() => deleteMachineObject(currentObject.id)}>Remove object</Button>
        </Box>
    );
};

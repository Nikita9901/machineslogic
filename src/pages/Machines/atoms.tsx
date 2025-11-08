import {Box, Button, Checkbox, Input, Typography} from "@mui/material";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import type {MachineObjectType, MachineType} from "../../types.ts";
import {useMachines, useMachinesObjects} from "../../hooks/use.tsx";
import {useEffect, useRef, useState} from "react";
import {debounce} from "lodash";
import {DateField} from "@mui/x-date-pickers";
import dayjs from "dayjs";

export const MachineCard = ({ machine }: { machine: MachineType }) => {
    const { updateMachine, deleteMachine } = useMachines();
    const { machineObjects } = useMachinesObjects();

    const machineObject = machineObjects?.find(
        (obj: MachineObjectType) => obj.id === machine.idObject
    );

    const [data, setData] = useState<MachineType>(machine);

    const debouncedUpdateRef = useRef(
        debounce((newData: Partial<MachineType>, getData: () => MachineType) => {
            updateMachine({ ...getData(), ...newData });
        }, 200)
    );

    useEffect(() => {
        return () => debouncedUpdateRef.current.cancel();
    }, []);

    const handleFieldChange = (key: string, value: string | number | boolean) => {
        console.log("handleFieldChange", key, value);
        setData(prev => {
            const updated = { ...prev, [key]: value };
            debouncedUpdateRef.current({ [key]: value }, () => updated);
            return updated;
        });
    };

    if (!machineObject) {
        return (
            <Box sx={{ border: "1px solid red", p: 2 }}>
                <Typography color="error">
                    ⚠️ MachineObject not found for idObject = {machine.idObject}
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                maxWidth: "350px",
                border: "1px solid grey",
                borderRadius: "8px",
                padding: "15px",
            }}
        >
            <Typography variant="h6" fontWeight="bold">
                {machineObject.title}
            </Typography>

            {machineObject.fields?.map((field, i) => (
                <Box key={i}>
                    <Typography fontWeight="bold">{field.key}</Typography>
                    {field.type === 'boolean' ? <Checkbox checked={!!data[field.key]} onChange={e => handleFieldChange(field.key, e.target.checked)}/> :
                        field.type === 'date' ? <DateField value={dayjs(data[field.key]?.toString())} onChange={e => handleFieldChange(field.key, e?.toISOString() || '')}/> :
                            <Input
                        fullWidth
                        value={data[field.key]?.toString() ?? ""}
                        onChange={e => handleFieldChange(field.key, e.target.value)}
                    />}

                </Box>
            ))}

            <Button
                color="error"
                variant="contained"
                onClick={() => deleteMachine(machine.id)}
            >
                Remove machine
            </Button>
        </Box>
    );
};
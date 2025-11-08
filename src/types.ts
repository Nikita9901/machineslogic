export type MachineType = {
    id: string,
    idObject: string,
    [key: string]: string | number | boolean | undefined
}

export type MachineObjectType = {
    id: string,
    type: string,
    title: string
    fields?: { id: string, key: string, type: string }[]
}
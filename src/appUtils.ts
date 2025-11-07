export type Todo = {
    id: number,
    text: string,
    status: Status
}

export enum Status {
    COMPLETE = 'complete',
    INCOMPLETE = 'incomplete'
}

export enum FilterType {
    ALL = 'all',
    COMPLETE = 'complete',
    INCOMPLETE = 'incomplete'
}

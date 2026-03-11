export interface UserType {
    id: number,
    firstname: string,
    lastname: string,
    age: number
}

export interface TeacherType {
    id: number,
    name: string,
    subject: string,
    type: "main" | "support"
}

export interface StudentType {
    id: number,
    name: string,
    grade: string,
    hasDebt: boolean,
    debtAmount?: number
}

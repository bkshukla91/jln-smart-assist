import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Token {
    id?: bigint;
    status: TokenStatus;
    patientAge: bigint;
    tokenNumber: string;
    patientPhone?: string;
    timestamp: bigint;
    patientName: string;
    estimatedWait: bigint;
    departmentId: bigint;
}
export interface Department {
    id: bigint;
    isEmergency: boolean;
    floor: bigint;
    roomNumbers: Array<bigint>;
    nameEn: string;
    nameHi: string;
    gate: string;
    createdAt: bigint;
    building: string;
    satelliteLocation?: string;
    isSatellite: boolean;
}
export interface UserProfile {
    name: string;
    role: string;
    department?: bigint;
}
export enum TokenStatus {
    served = "served",
    called = "called",
    waiting = "waiting"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDepartments(): Promise<Array<Department>>;
    getQueueStatus(departmentId: bigint): Promise<{
        currentToken?: string;
        queueLength: bigint;
        estimatedWait: bigint;
    }>;
    getToken(tokenId: bigint): Promise<Token>;
    getTokensByDepartment(departmentId: bigint): Promise<Array<Token>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    registerPatient(name: string, age: bigint, phone: string | null, departmentId: bigint): Promise<Token>;
    resetDailyQueue(): Promise<string>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateTokenStatus(tokenId: bigint, newStatus: TokenStatus): Promise<Token>;
}

import { mockDB } from "../db/db.js";

export const getAllRides = async () => {
    return await mockDB.rides
}

export const getRidesById = async () => {
    return await mockDB.rides
}
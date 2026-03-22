import { dbOperations, mockDB } from "../db/db.js";

export const getAllBooking = async () => {
    return await dbOperations.selectAllBookings()
}

export const getBookingById = async () => {
    return await dbOperations.selectAllBookings()
}

export const createBooking = async (userId, data) => {
    return await dbOperations.insertBooking(userId, data)
}

export const updateBooking = async (userId, rideId, data) => {
    return await dbOperations.updateBooking(userId, rideId, data)
}

export const cancelBooking = async (userId, rideId) => {
    return await dbOperations.cancelBooking(userId, rideId)
}
import * as service from "../services/booking-service.js"

export const getAllBooking = async (req, res) => {
    try {
        const booking = await service.getAllBooking()
        return res.status(200).json({
            data: booking
        })
    } catch (err) {
        console.log(err);
        const status = err.status || 500
        return res.status(status).json({
            message: err.message
        })
    }
}

export const getBookingById = async (req, res) => {
    try {
        const { id } = req.params

        const booking = await service.getBookingById(Number(id))
        return res.status(200).json({
            data: booking
        })
    } catch (err) {
        console.log(err);
        const status = err.status || 500
        return res.status(status).json({
            message: err.message
        })
    }
}

export const createBooking = async (req, res) => {
    try {
        const { userId } = req.params
        const data = req.body

        const booking = await service.createBooking(Number(userId), data)
        return res.status(201).json({
            data: booking
        })
    } catch (err) {
        console.log(err);
        const status = err.status || 500
        return res.status(status).json({
            message: err.message
        })
    }
}

export const updateBooking = async (req, res) => {
    try {
        const { userId, rideId } = req.params
        const data = req.body

        const booking = await service.updateBooking(Number(userId), Number(rideId), data)
        return res.status(200).json({
            data: booking
        })
    } catch (err) {
        console.log(err);
        const status = err.status || 500
        return res.status(status).json({
            message: err.message
        })
    }
}

export const cancelBooking = async (req, res) => {
    try {
        const { userId, rideId } = req.params

        await service.cancelBooking(Number(userId), Number(rideId))
        return res.status(204).send()
    } catch (err) {
        console.log(err);
        const status = err.status || 500
        return res.status(status).json({
            message: err.message
        })
    }
}
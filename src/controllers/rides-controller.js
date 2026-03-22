import * as service from "../services/rides-service.js"

export const getAllRides = async (req, res) => {
    try {
        const rides = await service.getAllRides()
        return res.status(200).json({
            data: rides
        })
    } catch (err) {
        console.log(err);
        const status = err.status || 500
        return res.status(status).json({
            message: err.message
        })
    }
}

export const getRidesById = async (req, res) => {
    try {
        const { id } = req.params

        const rides = await service.getRidesById(Number(id))
        return res.status(200).json({
            data: rides
        })
    } catch (err) {
        console.log(err);
        const status = err.status || 500
        return res.status(status).json({
            message: err.message
        })
    }
}
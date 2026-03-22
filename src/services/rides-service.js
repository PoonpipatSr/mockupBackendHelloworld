import * as repo from "../repositories/rides-repository.js"

export const getAllRides = async () => {
    const rides = await repo.getAllRides()

    if (rides.length === 0 || !rides) {
        const err = new Error(`No rides found.`)
        err.status = 404
        throw err
    }
    return rides
}

export const getRidesById = async (id) => {
    const rides = await repo.getRidesById()

    const ride = rides.filter(ride => ride.id === id)

    if (ride.length === 0 || !ride) {
        const err = new Error(`Ride with ID ${id} does not exist.`)
        err.status = 404
        throw err
    }
    return ride
}
import * as repo from "../repositories/booking-repository.js"

export const getAllBooking = async () => {
    const books = await repo.getAllBooking()

    if (books.length === 0 || !books) {
        const err = new Error("No bookings found.")
        err.status = 404
        throw err
    }
    return books
}

export const getBookingById = async (id) => {
    const books = await repo.getBookingById()

    const book = books.filter(book => book.bookingId === id)
    // console.log(book);
    
    if (book.length === 0 || !book) {
        const err = new Error(`Booking with ID ${id} does not exist.`)
        err.status = 404
        throw err
    }
    return book
}

export const createBooking = async (userId, data) => {
    const allBooks = await repo.getAllBooking();

    const newBookingTime = new Date(data.bookingDate).getTime();

    const isDuplicate = allBooks.find(b => 
        b.userId === Number(userId) && 
        b.rideId === Number(data.rideId) &&
        new Date(b.bookingDate).getTime() === newBookingTime
    );

    if (isDuplicate) {
        const err = new Error("You have already booked this ride for the selected time.");
        err.status = 409;
        throw err;
    }

    return await repo.createBooking(userId, data);
}

export const updateBooking = async (userId, rideId, data) => {
    const allBooks = await repo.getAllBooking();

    const existingBook = allBooks.find(b => 
        b.userId === Number(userId) && b.rideId === Number(rideId)
    );

    if (!existingBook) {
        const err = new Error("There is no booking for this ride.");
        err.status = 404;
        throw err;
    }

    return await repo.updateBooking(userId, rideId, data);
}

export const cancelBooking = async (userId, rideId) => {
    const books = await repo.getBookingById(userId)

    const book = books.find(b => b.rideId === rideId);
    if (book.length === 0 || !book) {
        const err = new Error(`Booking with ID ${id} does not exist.`)
        err.status = 404
        throw err
    }

    return await repo.cancelBooking(userId, rideId)
}
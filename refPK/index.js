import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ---------------------------------------------------------
// 1. Database Mockup (แยกข้อมูลตาม Group ID)
// ---------------------------------------------------------
const db = {
    // โครงสร้าง: [groupId]: { rides: [], bookings: [], users: [] }
};

// ฟังก์ชันสำหรับสร้าง Initial Data ให้แต่ละกลุ่มอัตโนมัติเมื่อมีการเรียกใช้
const getGroupData = (groupId) => {
    if (!db[groupId]) {
        db[groupId] = {
            rides: [
                { id: 1, name: "Roller Coaster", description: "Extreme speed and loops", price: 500, fastPassPrice: 200, image: "https://picsum.photos/200/300?random=1" },
                { id: 2, name: "Ferris Wheel", description: "Beautiful city view", price: 300, fastPassPrice: 100, image: "https://picsum.photos/200/300?random=2" },
                { id: 3, name: "Merry-Go-Round", description: "Classic family fun", price: 150, fastPassPrice: 50, image: "https://picsum.photos/200/300?random=3" },
                { id: 4, name: "Haunted House", description: "Spooky experience", price: 250, fastPassPrice: 100, image: "https://picsum.photos/200/300?random=4" },
                { id: 5, name: "Water Splash", description: "Get wet and cool down", price: 400, fastPassPrice: 150, image: "https://picsum.photos/200/300?random=5" }
            ],
            bookings: [],
            users: [
                { id: "u1", name: "Guest User", username: "user1", password: "password123" }
            ]
        };
    }
    return db[groupId];
};

// ---------------------------------------------------------
// 2. API Routes (Dynamic Group ID)
// ---------------------------------------------------------

// Check Service
app.get('/', (req, res) => res.send('Theme Park API Service is Running! 🎡'));

// --- Ride Information ---
app.get('/api/:groupId/rides', (req, res) => {
    const data = getGroupData(req.params.groupId);
    res.json(data.rides);
});

// --- Booking System (CRUD) ---

// Create Booking
app.post('/api/:groupId/bookings', (req, res) => {
    const { groupId } = req.params;
    const { visitorName, date, days, tickets, fastPassRides, totalPrice } = req.body;

    // Basic Validation
    if (!date || !tickets || tickets.length === 0) {
        return res.status(400).json({ message: "Missing required booking information" });
    }

    const data = getGroupData(groupId);
    const newBooking = {
        id: Date.now().toString(),
        visitorName,
        date,
        days, // 1 or 2
        tickets, // [{type: 'Adult', qty: 2}, ...]
        fastPassRides, // [1, 2] (Ride IDs)
        totalPrice,
        status: "confirmed",
        createdAt: new Date()
    };

    data.bookings.push(newBooking);
    res.status(201).json(newBooking);
});

// Read All Bookings (History)
app.get('/api/:groupId/bookings', (req, res) => {
    const data = getGroupData(req.params.groupId);
    res.json(data.bookings);
});

// Update Booking
app.put('/api/:groupId/bookings/:id', (req, res) => {
    const { groupId, id } = req.params;
    const data = getGroupData(groupId);
    const index = data.bookings.findIndex(b => b.id === id);

    if (index !== -1) {
        data.bookings[index] = { ...data.bookings[index], ...req.body };
        res.json(data.bookings[index]);
    } else {
        res.status(404).json({ message: "Booking not found" });
    }
});

// Delete Booking
app.delete('/api/:groupId/bookings/:id', (req, res) => {
    const { groupId, id } = req.params;
    const data = getGroupData(groupId);
    const initialLength = data.bookings.length;
    data.bookings = data.bookings.filter(b => b.id !== id);

    if (data.bookings.length < initialLength) {
        res.json({ message: "Booking deleted successfully" });
    } else {
        res.status(404).json({ message: "Booking not found" });
    }
});

// --- Mock Auth (Should Have) ---
app.post('/api/:groupId/login', (req, res) => {
    const { username, password } = req.body;
    const data = getGroupData(req.params.groupId);
    const user = data.users.find(u => u.username === username && u.password === password);

    if (user) {
        res.json({ message: "Login success", user: { id: user.id, name: user.name } });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});

// ---------------------------------------------------------
// 3. Start Server
// ---------------------------------------------------------
app.listen(PORT, () => {
    console.log(`
    =========================================
    🚀 Theme Park Service is online!
    📍 URL: http://localhost:${PORT}
    👥 10 Groups Isolation: Enabled
    🛠 Example: http://localhost:${PORT}/api/group1/rides
    =========================================
    `);
});
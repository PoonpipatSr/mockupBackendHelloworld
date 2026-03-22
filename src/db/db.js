export const mockDB = {
    rides: [
        { id: 1, name: "Roller Coaster", description: "Extreme speed and loops", price: 500, fastPassPrice: 2000, image: "https://picsum.photos/200/300?random=1" },
        { id: 2, name: "Ferris Wheel", description: "Beautiful city view", price: 300, fastPassPrice: 1200, image: "https://picsum.photos/200/300?random=2" },
        { id: 3, name: "Merry-Go-Round", description: "Classic family fun", price: 150, fastPassPrice: 800, image: "https://picsum.photos/200/300?random=3" },
        { id: 4, name: "Haunted House", description: "Spooky experience", price: 250, fastPassPrice: 1000, image: "https://picsum.photos/200/300?random=4" },
        { id: 5, name: "Water Splash", description: "Get wet and cool down", price: 400, fastPassPrice: 1800, image: "https://picsum.photos/200/300?random=5" }
    ],
    bookings: [
        { 
            bookingId: 1, 
            userId: 1, 
            rideId: 3, 
            isFastPass: true, 
            bookingDate: new Date("2026-04-12T13:30:00"),
            status: "confirmed", 
            createdAt: new Date("2026-03-20T10:30:00"), 
            updateAt: new Date("2026-03-20T10:30:00")   
        }
    ],
    users: [
        { id: 1, name: "Guest User", username: "guest", password: "password123", age: 18}
    ]
};

export const dbOperations = {
    
    // ฟังก์ชันรับข้อมูลจาก Repo มาเพิ่มลงตาราง bookings
    insertBooking: (userId, createData) => {
        let nextId = 1;
        // แก้จาก db เป็น mockDB เพื่อให้เรียกใช้ตัวแปรด้านบนได้ถูกต้อง
        if (mockDB.bookings.length > 0) {
            // เปลี่ยนมาหาค่า max จาก bookingId แทน id
            const maxId = Math.max(...mockDB.bookings.map(b => b.bookingId));
            nextId = maxId + 1;
        }

        // สร้าง record ใหม่
        const newRecord = {
            bookingId: nextId,
            userId: Number(userId), // ครอบ Number ไว้กันเหนียว
            ...createData, // 🌟 กระจายข้อมูลที่ส่งมา (เช่น rideId, isFastPass) ใส่ลงไปเลย
            // 🌟 ทับค่า bookingDate ด้วย Date Object (ดึงค่ามาจาก data.bookingDate)
            bookingDate: new Date(createData.bookingDate), 
            status: "confirmed", 
            createdAt: new Date(),    
            updateAt: new Date()      
        };

        mockDB.bookings.push(newRecord);
        return newRecord; // ส่งผลลัพธ์กลับไปให้ Repo
    },

    // ฟังก์ชันดึงข้อมูลทั้งหมด
    selectAllBookings: () => {
        return [...mockDB.bookings]; // แก้จาก db เป็น mockDB
    },

    updateBooking: (userId, rideId, updateData) => {
        // 1. หาตำแหน่ง (index) ของ booking จากคู่ userId และ rideId
        // ต้องตรงทั้ง 2 อย่างถึงจะถือว่าเป็นรายการที่เราต้องการแก้
        const index = mockDB.bookings.findIndex(b => 
            b.userId === Number(userId) && 
            b.rideId === Number(rideId)
        );

        // 2. ถ้าหาไม่เจอ ให้ return null กลับไป
        if (index === -1) {
            return null; 
        }

        // 🌟 3. จัดการข้อมูลก่อนอัปเดต (Pre-processing)
        // จัดการเรื่องรูปแบบวันที่ให้เป็น Date Object เหมือนเดิม
        let processedUpdateData = { ...updateData };
        if (processedUpdateData.bookingDate) {
            processedUpdateData.bookingDate = new Date(processedUpdateData.bookingDate);
        }

        // 4. ประกอบร่างข้อมูลใหม่
        const updatedRecord = {
            ...mockDB.bookings[index], // เอาข้อมูลเดิมมาตั้ง (userId กับ rideId เดิมจะยังอยู่)
            ...processedUpdateData,    // เอาข้อมูลใหม่ไปทับ (เช่น bookingDate หรือ isFastPass)
            updateAt: new Date()       // 🌟 บังคับแสตมป์เวลาปัจจุบันเสมอ
        };

        // 5. เอาข้อมูลที่อัปเดตแล้วไปแทนที่ใน Array เดิม
        mockDB.bookings[index] = updatedRecord;

        // 6. ส่งผลลัพธ์กลับไปให้ Repo
        return updatedRecord;
    },

    cancelBooking: (userId, rideId) => {
        // 1. หาตำแหน่ง (index) ของข้อมูลที่ต้องการลบ
        const index = mockDB.bookings.findIndex(b => 
            b.userId === Number(userId) && 
            b.rideId === Number(rideId)
        );

        // 2. ถ้าหาไม่เจอ ให้ return null กลับไป
        if (index === -1) {
            return null;
        }

        // 3. ทำการลบข้อมูลแบบ Hard Delete ด้วย .splice()
        // คำสั่ง .splice(ตำแหน่งที่ต้องการเริ่ม, จำนวนตัวที่จะลบ)
        const deletedRecords = mockDB.bookings.splice(index, 1);

        // 4. .splice() จะคืนค่ากลับมาเป็น "Array ของข้อมูลที่ถูกลบ"
        // เนื่องจากเราลบไปแค่ 1 ตัว ข้อมูลนั้นจะอยู่ที่ index 0 เสมอ
        return deletedRecords[0];
    }
};
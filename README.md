# 🎡 Theme Park API Documentation (Full Version)

เอกสารนี้รวบรวมข้อมูล Endpoint ทั้งหมดของ Mock Backend สำหรับ HelloWorld Project

Mock Backend นี้จัดทำขึ้นโดยสร้าง mock data ไว้ใน `./db/db.js` ที่เก็บข้อมูลอยู่ในรูปแบบของ Object แล้วค่อยเรียกมาใช้ 

**ดังนั้น :** ทุกครั้งหลังรันโค้ดใหม่ ข้อมูลจะมีแค่ใน `./db/db.js` เท่านั้น ซึ่งต้องทำข้อมูลใหม่ทุกหากต้องการทดสอบอะไรต่างๆ

---

## Default Data in `./db/db.js`
```
mockDB = {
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
```

---

## 📌 Base Configuration
* **Base URL:** `http://localhost:3000`
* **CORS Allowed Origin:** `http://localhost:3000` (รองรับ Methods: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
* **Content-Type:** `application/json`

---

## 🟢 1. Health Check
ใช้สำหรับทดสอบว่า Server Backend ทำงานอยู่หรือไม่

* **Method:** `GET`
* **Endpoint:** `/`
* **Description:** เช็คสถานะเซิร์ฟเวอร์
* **Response:** `"Say Hi! Mock Backend Jraa!!!"`

---

## 🎢 2. Rides API (`/api/rides`)
จัดการข้อมูลเครื่องเล่นภายในสวนสนุก

### 2.1 Get All Rides
* **Method:** `GET`
* **Endpoint:** `/api/rides`
* **Description:** ดึงข้อมูลเครื่องเล่นทั้งหมดในระบบ
* **Error Handling:** ถ้าหากในระบบไม่มีข้อมูลอยู่เลยจะ `Throw Error 404 Not Found`

### 2.2 Get Ride by ID
* **Method:** `GET`
* **Endpoint:** `/api/rides/:id`
* **Description:** ดึงข้อมูลเครื่องเล่นแบบเจาะจงด้วย ID
* **Error Handling:** ถ้าหาก client ส่งข้อมูลของ `id` ที่ไม่มีอยู่จริงในระบบจะทำการ `Throw Error 404 Not Found`
* **Path Variables:**
  * `id` (Number): รหัสของเครื่องเล่นที่ต้องการค้นหา

---

## 🎫 3. Bookings API (`/api/bookings`)
จัดการระบบการจองคิวเครื่องเล่น (CRUD ครบถ้วน)

### 3.1 Get All Bookings
* **Method:** `GET`
* **Endpoint:** `/api/bookings`
* **Description:** ดึงประวัติการจองทั้งหมดในระบบ
* **Error Handling:** ถ้าหากในระบบไม่มีข้อมูลอยู่เลยจะ `Throw Error 404 Not Found`

### 3.2 Get Booking by ID
* **Method:** `GET`
* **Endpoint:** `/api/bookings/:id`
* **Description:** ค้นหาการจองแบบเจาะจง
* **Error Handling:** ถ้าหาก client ส่งข้อมูลของ `id` ที่ไม่มีอยู่จริงในระบบจะทำการ `Throw Error 404 Not Found`
* **Path Variables:**
  * `id` (Number): รหัสการจอง (`bookingId`)

### 3.3 Create a Booking (สร้างการจองใหม่)
* **Method:** `POST`
* **Endpoint:** `/api/bookings/users/:userId`
* **Description:** สร้างรายการจองเครื่องเล่นใหม่สำหรับผู้ใช้งาน
* **Error Handling:** ถ้าหาก client ส่งข้อมูลของ `userId, rideId และ bookingDate` ซ้ำกันกับข้อมูลที่มีอยู่ระบบจะทำการ `Throw Error 409 Duplicate`
* **Path Variables:**
  * `userId` (Number): รหัสของผู้ใช้งานที่ทำการจอง
* **Request Body (JSON):**
  ```json
  {
      "rideId": 2,
      "isFastPass": true,
      "bookingDate": "2026-04-15T10:00:00"
  }

### 3.4 Update a Booking (แก้ไขการจอง)
* **Method:** `PUT`
* **Endpoint:** `/api/bookings/users/:userId/rides/:rideId`
* **Description:** อัปเดตข้อมูลการจอง (เช่น เลื่อนวัน, เปลี่ยนสถานะ Fast Pass)
* **Error Handling:** ถ้าหาก client ส่งข้อมูลของ `userId และ rideId` ที่ไม่มีอยู่จริงในระบบจะทำการ `Throw Error 404 Not Found`
* **Path Variables:**
  * `userId` (Number): รหัสของผู้ใช้งาน
  * `rideId` (Number): รหัสเครื่องเล่นที่เคยจองไว้
* **Request Body (JSON):** *(ส่งมาเฉพาะฟิลด์ที่ต้องการแก้ไข)*
  ```json
  {
      "bookingDate": "2026-04-20T14:30:00",
      "isFastPass": false
  }

### 3.5 Cancel a Booking (ลบการจอง / Hard Delete)
* **Method:** `DELETE`
* **Endpoint:** `/api/bookings/users/:userId/rides/:rideId`
* **Description:** ลบข้อมูลการจองออกจากระบบแบบถาวร (Hard Delete)
* **Error Handling:** ถ้าหาก client ส่งข้อมูลของ `userId และ rideId` ที่ไม่มีอยู่จริงในระบบจะทำการ `Throw Error 404 Not Found`
* **Path Variables:**
  * `userId` (Number): รหัสของผู้ใช้งาน
  * `rideId` (Number): รหัสเครื่องเล่นที่ต้องการลบคิว
* **Success Response:** `204 No Content`
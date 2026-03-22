# 🎡 Theme Park API Documentation (Full Version)

เอกสารนี้รวบรวมข้อมูล Endpoint ทั้งหมดของ Mock Backend สำหรับ HelloWorld Project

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

### 2.2 Get Ride by ID
* **Method:** `GET`
* **Endpoint:** `/api/rides/:id`
* **Description:** ดึงข้อมูลเครื่องเล่นแบบเจาะจงด้วย ID
* **Path Variables:**
  * `id` (Number): รหัสของเครื่องเล่นที่ต้องการค้นหา

---

## 🎫 3. Bookings API (`/api/bookings`)
จัดการระบบการจองคิวเครื่องเล่น (CRUD ครบถ้วน)

### 3.1 Get All Bookings
* **Method:** `GET`
* **Endpoint:** `/api/bookings`
* **Description:** ดึงประวัติการจองทั้งหมดในระบบ

### 3.2 Get Booking by ID
* **Method:** `GET`
* **Endpoint:** `/api/bookings/:id`
* **Description:** ค้นหาการจองแบบเจาะจง
* **Path Variables:**
  * `id` (Number): รหัสการจอง (`bookingId`)

### 3.3 Create a Booking (สร้างการจองใหม่)
* **Method:** `POST`
* **Endpoint:** `/api/bookings/users/:userId`
* **Description:** สร้างรายการจองเครื่องเล่นใหม่สำหรับผู้ใช้งาน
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
* **Path Variables:**
  * `userId` (Number): รหัสของผู้ใช้งาน
  * `rideId` (Number): รหัสเครื่องเล่นที่ต้องการลบคิว
* **Success Response:** `204 No Content`
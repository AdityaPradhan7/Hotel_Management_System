# 🌞 Sunshine Hotel - Full-Stack Hotel Management System  

This project is a **full-stack hotel management system** designed for a fictional hotel named **Sunshine Hotel**. It features **both guest and staff portals**, enabling smooth hotel operations such as booking management, room tracking, guest records, and staff controls.  

👉 [**Project Demonstration (Videos, ER Diagram)**](https://drive.google.com/drive/folders/1QiBaghdHoN8BLSTv2eP36mvQJB-lxwCa)  

---

## ✨ Features  

### 🏨 Guest Portal  
- Search available rooms by selecting **check-in and check-out dates**.  
- Choose **room type** (Standard, Deluxe, Suite) and number of rooms dynamically.  
- **Booking summary** shown before final confirmation.  
- After entering guest details, a **PDF booking receipt** is generated with:  
  - Room-wise subtotals  
  - Grand total  

### 👨‍💼 Staff Portal  
- **Global Controls (available on all pages):**  
  - Update room status to **"Booked"** if today is the check-in date.  
  - Update room status to **"Pending Checkout"** if today is the checkout date.  
  - Delete bookings **older than 3 months**.  
- View and manage **individual booking records**.  
- Access **live data** from all relevant database tables.  

---

## ⚙️ Backend Development (Syncloop APIs)  
- **15 APIs** created using **Syncloop** to handle bookings, status updates, guest info, PDF generation, etc.  
- Queries used:  
  - **12 DML (INSERT, UPDATE, DELETE)**  
  - **7 DQL (SELECT)**  
- Database: **MySQL** (connected via JDBC, integrated with Syncloop APIs).  

---

## 📌 Automation Features (Planned vs Implemented)  
Planned automation (using Syncloop Scheduler):  
- Auto-update room status to **Booked** when the check-in date is reached.  
- Auto-update room status to **Pending Checkout** on the checkout date.  
- Auto-delete booking records older than 3 months.  

⚠️ **Note:** These could not be implemented due to a **Syncloop Scheduler Docker error** (`java.lang.Exception: Table "Schedulers" not found…`).  
Instead, **manual staff portal buttons** were added to simulate these operations.  

---

## 🛠️ Tech Stack  
- **Frontend:** React.js, CSS, jsPDF (for PDF generation)  
- **Backend:** Syncloop (Low-code API development & integration)  
- **Database:** MySQL  

---

## 📂 Project Demo & ER Diagram  
🎥 Video demonstrations and 📸 ER Diagram are available here:  
👉 [Google Drive Link](https://drive.google.com/drive/folders/1QiBaghdHoN8BLSTv2eP36mvQJB-lxwCa)  

### 📸 ER Diagram  
![ER Diagram](https://drive.google.com/uc?export=view&id=18VP1cn9Vpns7j2KYjskro8zDjTr5yZ6O)  

---

## 🚀 Getting Started  

### Clone the Repository  
```bash
git clone https://github.com/AdityaPradhan7/Hotel_Management_System.git
cd Hotel_Management_System

# 🌞 Sunshine Hotel - A Hotel Management System

## 📄 Description
Sunshine Hotel is a full-stack hotel room booking system built with a sleek frontend and a complex backend that handles bookings, guest information, and room availability. The application offers a seamless booking experience—from selecting room types based on check-in/out dates to generating a PDF confirmation.

## 🧰 Tech Stack

### Frontend:
- React JS
- CSS
- Axios
- jsPDF

### Backend:
- Syncloop (APIs, SQL database services, scheduler)
- MySQL (Database)

## 🛠️ Approach

The development process followed a structured approach:

1. **Database Design**:  
   The foundation involved planning the relational structure for handling rooms, bookings, and guests effectively.  
   Four main tables were created:
   - `room_master`
   - `booking_master`
   - `booking_detail`
   - `guest_master`  
   Multiple foreign keys and two triggers were implemented for data integrity and automation.

2. **Backend (Syncloop)**:  
   APIs were built using Syncloop with crucial logics, like to prevent double bookings on the.  
   A scheduler was configured to:
   - Automatically mark rooms as *booked* at midnight on the check-in date.
   - Change the status to *pending checkout* at midnight on the checkout date.
   Hotel staff can manually update room statuses to *occupied* or *available* on check-in and check-out. They can cancel any bookings as well if needed.

3. **Frontend Development**:  
   Once the backend was ready, the React frontend was developed with a clean UI. The landing page allows users to:
   - Enter check-in and check-out dates
   - View available room types (Standard, Deluxe, Suite)
   - Select rooms, enter their own as well as guest details, and finalize the booking  
   On successful booking, a downloadable PDF confirmation is generated containing all relevant information.

> **Note:** Room numbers are never displayed on the website or invoice. Guests learn their room number only during physical check-in.

## ✅ Final Summary

Sunshine Hotel Booking System is a complete reservation flow tailored for hotel management:
- Real-time room availability
- Booking,room and Guest detail management
- Scheduler-based backend automation
- Professional booking confirmation PDFs

While the payment system is **intentionally omitted** for now (to be handled physically at check-in), the project lays down a solid foundation for future integration.

🗂️ To explore:
- Run the SQL file in this repo to view the full database schema
- Import the Syncloop package from this repo into your local Syncloop workspace using docker to explore the backend logic
- Setup the frontend code and start the server using 'npm start'
---


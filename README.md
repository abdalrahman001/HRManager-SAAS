# 🏢 HR Management System (Beta)

A **Node.js + Express.js + MySQL** based **HR Management System**, built as a SaaS-style backend to manage employees, departments, positions, attendance, and leaves.  
Currently in **beta version**, with core modules functional and extensible for future features.

---

## 🚀 Features
- **User Authentication & Authorization** (JWT, role-based access)
- **Employee Management** (CRUD operations)
- **Departments & Positions** (structure management)
- **Attendance Tracking** (check-in/out, break events)
- **Leave Management** (employee self-service + admin approvals)
- **Role-based Access Control** (admin vs employee routes)

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js  
- **Database:** MySQL  
- **Auth:** JWT + bcrypt  
- **Architecture:** RESTful APIs, modular routes & controllers  

---

## 📂 Project Structure
src/
├── controllers/ # Business logic
├── models/ # Database queries
├── routes/ # API endpoints
├── config/ # Auth & DB config
└── app.js # Main entry point

yaml
Copy code

---

## ⚡ Getting Started

### 1️⃣ Clone the repo
```bash
git clone https://github.com/your-username/hr-management-system.git
cd hr-management-system
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Configure Environment
Create a .env file in the root:

env
Copy code
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=hr_system
ACCESS_TOKEN_SECRET=yourSecretKey
ACCESS_TOKEN_EXPIRES_IN=1h
4️⃣ Run the app
bash
Copy code
npm start
Server should now run on:

arduino
Copy code
http://localhost:5000
📖 Example API Endpoints
👤 Authentication
POST /users/login

json
Copy code
{
  "email": "admin@example.com",
  "password": "admin123"
}
📅 Leaves
POST /leaves/self (Employee creates leave)

json
Copy code
{
  "leave_type": "sick",
  "start_date": "2025-09-15",
  "end_date": "2025-09-17",
  "reason": "Flu"
}
GET /leaves (Admin gets all leaves)
DELETE /leaves/self/:leave_id (Employee deletes own leave)

🧪 Status
✅ Core features implemented
⚠️ Beta version – needs further testing & UI integration
🚧 Next steps: payroll, reporting dashboards, notifications

👨‍💻 Author
Built with ❤️ by Abdalrahman Wael

🎓 CS & AI Student, Cairo University

🔗 LinkedIn:https://www.linkedin.com/in/abdalrahman-wael/

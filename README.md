# 🚀 PTPMNM Fullstack Project - MSSV: DH52201115

## 📌 Project Overview
Fullstack application with:
- **Frontend:** HTML/CSS/JavaScript
- **Backend:** Node.js + Express
- **Database:** JSON file (simulated)
- **Deployment:** Render (Full Cloud)
- **CI/CD:** GitHub Actions

## 🎯 Student Information
- **MSSV:** DH52201115
- **Project:** Bài tập PTPMNM - Fullstack CI/CD
- **Platform:** Render + GitHub Actions

## 📂 Project Structure
ptpmnm-fullstack/
├── frontend/
│ └── index.html # Frontend interface
├── backend/
│ ├── server.js # Express server
│ ├── package.json # Dependencies
│ ├── database.json # Simulated database
│ └── students.js # Data module
├── .github/workflows/
│ └── deploy.yml # GitHub Actions workflow
└── README.md

## 🔧 Technologies Used
- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** JSON file (simulation)
- **CI/CD:** GitHub Actions
- **Hosting:** Render (Full Cloud)
- **Version Control:** Git, GitHub

## 🚀 API Endpoints
- `GET /api/mssv` - Get student information
- `GET /api/students` - List all students
- `GET /api/students/DH52201115` - Get specific student
- `GET /api/health` - Health check endpoint
- `GET /` - Main page with API documentation

## 🔄 CI/CD Pipeline
1. **Push code** to GitHub main branch
2. **GitHub Actions** automatically triggers
3. **Test stage:** Validate code and MSSV
4. **Deploy stage:** Ready for Render deployment
5. **Auto-deploy** on Render (if configured)

## 🌐 Deployment URLs
- **GitHub Repository:** [https://github.com/LeAnNguyen/ptpmnm-fullstack](https://github.com/LeAnNguyen/ptpmnm-fullstack)
- **Render Deployment:** [https://ptpmnm-fullstack.onrender.com](https://ptpmnm-fullstack.onrender.com)
- **API Endpoint:** [https://ptpmnm-fullstack.onrender.com/api/mssv](https://ptpmnm-fullstack.onrender.com/api/mssv)

## 📝 How to Run Locally
```bash
# Clone repository
git clone https://github.com/LeAnNguyen/ptpmnm-fullstack.git
cd ptpmnm-fullstack

# Install backend dependencies
cd backend
npm install

# Start backend server
npm start

# Open frontend in browser
# Go to: http://localhost:3000
🔗 Links
GitHub Actions: View Workflow Runs

Render Dashboard: https://dashboard.render.com

Student Info: MSSV DH52201115

📞 Contact
Student: Le An Nguyen

MSSV: DH52201115

Subject: PTPMNM (Phát triển phần mềm mã nguồn mở)

---

## 🐙 **BƯỚC 2: TẠO REPO GITHUB MỚI**

```bash
# Trong thư mục ptpmnm-fullstack
git init
git add .
git commit -m "🎉 Initial commit: PTPMNM Fullstack - MSSV: DH52201115"

# Tạo repo trên GitHub: ptpmnm-fullstack-DH52201115
# Sau đó push
git remote add origin https://github.com/LeAnNguyen/ptpmnm-fullstack-DH52201115.git
git branch -M main
git push -u origin main
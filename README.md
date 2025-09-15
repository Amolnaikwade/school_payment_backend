# 🎓 School Payment & Dashboard Backend

This is a **NestJS microservice** for managing school payments, transactions, and dashboards.  
It integrates with a Payment Gateway API, supports **JWT authentication with roles**, and connects to **MongoDB Atlas**.

---

## 🚀 Features
- 🔐 JWT Authentication with Role-based Guards (Admin / Trustee / Student)
- 📦 MongoDB Schemas (Orders, OrderStatus, WebhookLogs, Users)
- 💳 Payment Gateway Integration (`/create-payment`)
- 📩 Webhook Handling (`/payment/webhook`)
- 📊 Transaction APIs (`/transactions`, `/transactions/school/:id`, `/transactions/status/:id`)
- ✅ DTO Validation (`class-validator`)
- 📘 Swagger API Documentation

---

## 📦 Tech Stack
- **NestJS** (Node.js Framework)
- **MongoDB Atlas**
- **JWT** (Authentication)
- **Swagger** (API Docs)

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/your-username/school-payment-backend.git
cd school-payment-backend

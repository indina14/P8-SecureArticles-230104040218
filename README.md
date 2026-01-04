Nama    : Indina Nor Azizah
NIM     : 230104040218
Dosen Pengampu: Muhayat, M.IT 
Mata Kuliah: Web Service Engineering

# Secure & Observable RESTful CRUD API - Praktikum 8
Secure & Observable RESTful CRUD API (Articles)
Proyek ini adalah implementasi RESTful API tingkat lanjut untuk pengelolaan resource Articles. Fokus utama proyek ini adalah penerapan 7 Prinsip RESTful, keamanan (Hardening & JWT), serta aspek observabilitas (Logging & Metrics).


## 🚀 Fitur Utama
* **RESTful CRUD**: Implementasi penuh operasi Create, Read, Update, dan Delete.
* **JWT Authentication**: Sistem login menggunakan *Access Token* dan *Refresh Token*.
* **Role-Based Access Control (RBAC)**: Pembatasan akses berdasarkan peran `admin` dan `user`.
* **API Hardening**: Validasi input, Rate Limiting, dan Security Headers (Helmet).
* **Observability**: Structured logging dengan Pino dan pelacakan request via `correlation-id`.

---

📂 Struktur Folder
Proyek ini menggunakan arsitektur Layered System untuk memisahkan tanggung jawab kode:


Plaintext

src/
├── config/          # Konfigurasi env dan database [cite: 269]
├── controllers/     # Logika penanganan request [cite: 276]
├── docs/            # Dokumentasi OpenAPI/Swagger [cite: 299]
├── middlewares/     # Auth, validation, dan observability [cite: 286]
├── repositories/    # Akses langsung ke database (Mongoose) [cite: 283]
├── routes/          # Definisi endpoint API [cite: 272]
├── services/        # Logika bisnis utama [cite: 280]
├── utils/           # Helper (Logger, JWT, Response) [cite: 295]
├── app.js           # Express App setup [cite: 267]
└── server.js        # Entry point server [cite: 268]

🛠️ Cara Menjalankan
Prasyarat
Node.js 18+ atau 20 LTS 

MongoDB Atlas atau Local 

Instalasi & Menjalankan
Clone repository dan masuk ke folder proyek.

Install dependencies:

Bash

npm install
``` [cite: 357]
Konfigurasi Environment: Salin .env.example menjadi .env dan sesuaikan nilainya (Port, DB_URI, JWT_SECRET).


Jalankan Mode Pengembangan:

Bash

npm run dev
``` [cite: 36]

## 📸 Bukti Implementasi (Album Foto Laporan pada filee WSE8)

## 📋 Tabel Endpoint
### Auth Endpoints
| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| POST | `/api/auth/register` | Register user baru |
| POST | `/api/auth/login` | Login → dpt accessToken + refreshToken |
| POST | `/api/auth/refresh` | Minta accessToken baru via refreshToken |
| POST | `/api/auth/logout` | Logout & invalidate refreshToken |

### Articles Endpoints
| Method | Endpoint | Role | Deskripsi |
| :--- | :--- | :--- | :--- |
| GET | `/api/articles` | Public | List all articles + pagination |
| POST | `/api/articles` | User/Admin | Create article |
| PUT | `/api/articles/:id` | Owner/Admin | Update article |
| DELETE | `/api/articles/:id` | Admin | Delete article |

## 🛠️ Cara Menjalankan
1.  **Install Dependencies**: `npm install`
2.  **Konfigurasi .env**: Sesuaikan `MONGO_URI` dan `JWT_SECRET`.
3.  **Run Server**: `npm run dev`

---
**Dosen Pengampu**: Muhayat, M.IT  
**Matakuliah**: Web Service Engineering 20251
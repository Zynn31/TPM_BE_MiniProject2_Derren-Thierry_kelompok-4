# Tagihin – Pelacak Langganan dan Tagihan Bulanan (Mini Project 2 Back End)

Pengembangan Mini Project 1 menjadi aplikasi Client-Server: frontend (HTML + Vanilla JS) terhubung ke REST API Express.js dengan database MySQL melalui Prisma ORM.

Nama: Derren Thierry | Kelas: Back-End

## Teknologi
Node.js, Express.js 5, MySQL, Prisma ORM 6, CORS, dotenv.

## Model dan Relasi (1-to-N)
- `Category` (id, nama) memiliki banyak `Tagihan`
- `Tagihan` (id, nama, nominal, siklus, hari, bulan, tahun, catatan, lunas, categoryId, createdAt) dimiliki oleh satu `Category`

## Cara Menjalankan
1. Pastikan Node.js dan MySQL (misalnya XAMPP) sudah terpasang, lalu nyalakan MySQL.
2. Install dependensi:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env`, lalu sesuaikan:
   ```env
   DATABASE_URL="mysql://root:@localhost:3306/tagihin"
   PORT=5000
   ```
4. Buat database dan tabel:
   ```bash
   npx prisma migrate dev
   ```
5. Isi data dummy (5 kategori, 22 tagihan):
   ```bash
   npm run seed
   ```
6. Jalankan backend di http://localhost:5000:
   ```bash
   npm run dev
   ```
7. Di terminal lain, jalankan frontend di http://localhost:3000:
   ```bash
   npm run frontend
   ```

Catatan: `npm run seed` menghapus semua data lama sebelum mengisi ulang.

## Endpoint API
Semua endpoint diawali `/api`.

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/health` | Cek server dan database |
| GET | `/categories` | Daftar kategori (beserta jumlah tagihan) |
| GET | `/categories/:id` | Detail kategori beserta tagihannya |
| POST | `/categories` | Tambah kategori |
| PUT | `/categories/:id` | Ubah kategori |
| DELETE | `/categories/:id` | Hapus kategori (ditolak bila masih dipakai tagihan) |
| GET | `/tagihan` | Daftar tagihan, mendukung `?search=` |
| GET | `/tagihan/:id` | Detail tagihan |
| POST | `/tagihan` | Tambah tagihan (kategori dikirim berupa nama) |
| PUT | `/tagihan/:id` | Ubah tagihan |
| PATCH | `/tagihan/:id/lunas` | Ubah status lunas |
| DELETE | `/tagihan/:id` | Hapus tagihan |

Format respons: `{ "success": true/false, "message": "...", "data": ... }`.
Kode status: 200, 201, 204, 400 (input tidak valid), 404 (tidak ditemukan), 500 (kesalahan server).

## Pengujian API
Import `postman_collection.json` ke Postman lalu jalankan dengan Collection Runner (berurutan). Berisi 30 request positif dan negatif untuk semua endpoint.

## Struktur Folder
```
├── prisma/            schema.prisma, migrations/, seed.js
├── public/            frontend (index.html, css/, src/)
├── src/
│   ├── config/        app.config.js
│   ├── controllers/   categoryController.js, tagihanController.js
│   ├── middlewares/   errorHandler.js, validator.js
│   ├── routes/        index.js, categoryRoutes.js, tagihanRoutes.js
│   └── utils/         prismaClient.js, response.js
├── app.js
├── server.js
├── postman_collection.json
└── .env.example
```
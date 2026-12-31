# YoloTrips

YoloTrips adalah prototipe web untuk menjelajahi contoh perjalanan kelompok kecil dan mencoba proses pendaftaran trip. Aplikasi ini memodelkan dua peran: **traveler** yang memilih trip dan mengirim pendaftaran, serta **crew/admin** yang melihat dan mengelola pendaftaran.

> **Status aplikasi:** tanggal, harga, rating, ketersediaan tempat, dan beberapa booking adalah data contoh. Booking yang berhasil disimpan belum berarti pembayaran sudah dilakukan atau trip sudah dikonfirmasi operator.

## Gambaran bisnis

Konsep yang dimodelkan adalah open trip: beberapa traveler mendaftar pada keberangkatan yang sama, lalu crew mengelola daftar peserta dan menghubungi mereka untuk koordinasi. Traveler memakai halaman depan untuk membandingkan tujuan dan jadwal. Admin memakai dashboard untuk menangani pendaftaran setelah masuk.

Saat ini aplikasi adalah prototipe alur tersebut. Belum ada katalog penawaran yang terhubung ke operator, inventaris tempat secara langsung, atau pembayaran yang diselesaikan di checkout.

```mermaid
flowchart LR
  T[Traveler] --> H[Homepage: cari tujuan dan jadwal]
  H --> D[Detail destinasi]
  D --> B[Form booking contoh]
  B --> DB[(Booking tersimpan)]
  C[Crew/Admin] --> L[Login]
  L --> A[Dashboard admin]
  DB --> A
  A --> W[Ping WhatsApp atau ubah status]
  A --> X[Batalkan booking]
```

## Alur traveler

1. **Homepage (`/`)** — mencari destinasi, memfilter berdasarkan minat, dan melihat contoh jadwal, harga, serta ketersediaan.
2. **Detail destinasi (`/destination/[id]`)** — membaca ringkasan rute, highlight, itinerary, dan checklist barang; lalu memilih salah satu jadwal contoh.
3. **Booking (`/book/[id]`)** — mengisi nama, email, WhatsApp, dan jumlah traveler.
4. **Travel preference** — memilih minat perjalanan. Pilihan ini disimpan pada booking dan terlihat admin. Pilihan tersebut tidak mengubah destinasi, itinerary, harga, atau mengelompokkan traveler secara otomatis.
5. **Review** — memeriksa ringkasan, lalu menyimpan booking contoh. Aplikasi membuat kode demo dan menampilkan ringkasan; ini bukan tiket perjalanan yang dapat dipakai.

### Yang terjadi saat booking disimpan

- Booking disimpan di SQLite lokal. Untuk development, aplikasi juga punya data fallback jika SQLite tidak dapat dipakai.
- Jumlah tempat pada jadwal dikurangi sesuai jumlah traveler.
- Endpoint pembayaran Midtrans dipanggil, tetapi halaman booking saat ini tidak mengarahkan traveler ke checkout atau memverifikasi pembayaran. **Tidak ada pembayaran yang dikumpulkan oleh flow ini.**
- Email memakai log mock jika `RESEND_API_KEY` tidak tersedia. WhatsApp dikirim kemudian oleh admin, bukan otomatis saat traveler mengisi form.

## Alur admin

Admin membuka `/admin`. Jika belum login, aplikasi mengarahkan ke `/login`. Admin hanya mengakses dashboard setelah sesi login valid.

| Bagian dashboard | Fungsi |
| --- | --- |
| **Bookings & Registrations** | Melihat booking, kontak traveler, tujuan, tanggal, jumlah orang, preferensi, dan status. Data awal di database development berisi booking contoh. |
| **Search dan filter** | Mencari booking berdasarkan nama, email, atau kode; memfilter tujuan dan status. |
| **Awaiting / Pinged** | `Awaiting` berarti booking tersimpan dan menunggu tindak lanjut crew. `Pinged` berarti admin sudah menjalankan aksi ping. Status database-nya adalah `confirmed` dan `pinged`. |
| **Auto Ping WA** | Mengirim pesan melalui Fonnte bila token tersedia. Tanpa token, aplikasi hanya menulis simulasi ke log server; status UI tetap dapat berubah menjadi `Pinged`. |
| **Cancel Booking** | Menghapus booking dan mengembalikan jumlah tempat pada jadwal. |
| **Media Manager** | Mengunggah gambar. Server mengubahnya menjadi WebP berukuran 1200 × 800 untuk folder upload lokal. |

Angka di kartu dashboard dihitung dari booking yang tersimpan. Karena data yang ada masih contoh dan pembayaran tidak dilakukan di checkout, angka booking value bukan pendapatan yang sudah dibayar.

## Status yang terlihat

```text
Traveler menyimpan booking
  └── database: confirmed → dashboard: Awaiting
        ├── admin menjalankan ping → database: pinged → dashboard: Pinged
        └── admin membatalkan → booking dihapus dan tempat dikembalikan
```

Ping bisa dikirim ulang. Dalam mock mode, pesannya tidak sampai ke traveler meskipun UI menandai aksi ping.

## Batasan prototipe

- Jadwal, harga, rating, jumlah tempat, dan booking bukan penawaran atau transaksi live.
- Preferensi traveler dicatat untuk admin; belum ada pencocokan atau pengelompokan otomatis.
- Pembayaran belum diselesaikan di UI booking.
- Email dan WhatsApp bergantung pada konfigurasi layanan. Tanpa konfigurasi, keduanya berjalan dalam mode mock.
- Informasi itinerary dan inclusions perlu diverifikasi oleh operator sebelum dipakai sebagai penawaran nyata.

## Menjalankan secara lokal

```powershell
cd D:\WorkSpace\yat-app
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk homepage traveler. Login admin ada di [http://localhost:3000/login](http://localhost:3000/login), dashboard ada di [http://localhost:3000/admin](http://localhost:3000/admin).

Atur akun awal sebelum database dibuat dengan `.env.local`:

```env
ADMIN_INITIAL_EMAIL=admin@example.com
ADMIN_INITIAL_PASSWORD=choose-a-password
ADMIN_SESSION_SECRET=replace-with-a-random-secret-of-at-least-32-characters
```

Email dan password awal hanya dipakai saat tabel admin masih kosong. Mengubah nilai tersebut setelah akun sudah tersimpan tidak mengganti akun dalam database. File `.env.local` tidak ikut Git.

Integrasi opsional:

- `RESEND_API_KEY` untuk email.
- `MIDTRANS_SERVER_KEY` dan `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY` untuk membuat transaksi Midtrans. Halaman booking tetap perlu alur redirect dan verifikasi pembayaran sebelum dapat dianggap checkout sungguhan.
- `FONNTE_TOKEN` untuk ping WhatsApp dari dashboard.

Database development berada di `data/yolotrips.db` dan tidak disimpan di Git.

## Teknologi

- Next.js App Router dan React
- Tailwind CSS
- SQLite melalui `better-sqlite3`
- Zod untuk validasi request
- Midtrans, Resend, Fonnte, dan Sharp untuk integrasi pendukung

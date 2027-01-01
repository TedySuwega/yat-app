# YoloTrips

YoloTrips adalah prototipe web untuk menjelajahi contoh perjalanan kelompok kecil dan mencoba proses pendaftaran trip. Aplikasi ini memodelkan dua peran: **traveler** yang memilih trip dan mengirim pendaftaran, serta **crew/admin** yang melihat dan mengelola pendaftaran.

> **Status aplikasi:** tanggal, harga, rating, ketersediaan tempat, dan beberapa booking adalah data contoh. Booking yang berhasil disimpan belum berarti pembayaran sudah dilakukan atau trip sudah dikonfirmasi operator.

## Gambaran bisnis

Konsep yang dimodelkan adalah **open trip yang dipimpin crew YoloTrips dalam grup kecil**. Seseorang bisa mendaftar sendiri atau bersama teman; targetnya 8 traveler agar trip layak dijalankan dan kapasitasnya maksimal 12. Nilai utamanya adalah pergi bersama crew yang dikenal, bertemu orang baru dalam grup yang tetap kecil, dan punya ruang untuk menyesuaikan aktivitas.

Itinerary sebaiknya punya dua lapis: **anchor tetap** (tanggal, tiket/event yang sudah dibeli, dan perpindahan penting) serta **waktu fleksibel** (makan, toko, atau stop opsional). Urutan aktivitas fleksibel dapat berubah bila agenda sebelumnya molor, cuaca berubah, atau grup sepakat memilih opsi lain. Rute di aplikasi masih contoh; crew perlu menyepakati versi final dengan peserta sebelum keberangkatan.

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
2. **Detail destinasi (`/destination/[id]`)** — membaca ringkasan rute, highlight, itinerary, dan checklist barang; lalu memilih salah satu jadwal contoh. Setiap trip menampilkan minimum 8 dan kapasitas 12.
3. **Booking (`/book/[id]`)** — mengisi nama, email, WhatsApp, dan jumlah traveler.
4. **Travel preference** — memilih minat perjalanan. Langkah ini membantu crew memahami minat peserta dan jadi bahan obrolan/pengelompokan manual. Pilihan tersebut tidak mengubah destinasi, itinerary, harga, atau mengelompokkan traveler secara otomatis.
5. **Review** — memeriksa ringkasan, lalu menyimpan pendaftaran contoh. Aplikasi membuat kode demo dan menampilkan ringkasan; ini bukan tiket perjalanan yang dapat dipakai dan tidak mengonfirmasi keberangkatan.

Kartu **View trip** mengarah ke detail lebih dulu; tanggal yang dipilih tetap terbawa ke halaman detail dan form traveler. Halaman detail memberi ringkasan lokasi, crew, peta area, itinerary, transparansi harga yang belum lengkap, dan FAQ sebelum traveler memulai pendaftaran.

### Yang terjadi saat booking disimpan

- Booking disimpan di SQLite lokal. Untuk development, aplikasi juga punya data fallback jika SQLite tidak dapat dipakai.
- Jumlah tempat pada jadwal dikurangi sesuai jumlah traveler. Pendaftaran dibuka sebelum minimum tercapai; trip belum layak dianggap siap sampai 8 tempat terisi.
- Endpoint pembayaran Midtrans dipanggil, tetapi halaman booking saat ini tidak mengarahkan traveler ke checkout atau memverifikasi pembayaran. **Tidak ada pembayaran yang dikumpulkan oleh flow ini.**
- Email memakai log mock jika `RESEND_API_KEY` tidak tersedia. WhatsApp dikirim kemudian oleh admin, bukan otomatis saat traveler mengisi form.

## Alur admin

Admin membuka `/admin`. Jika belum login, aplikasi mengarahkan ke `/login`. Admin hanya mengakses dashboard setelah sesi login valid.

| Bagian dashboard | Fungsi |
| --- | --- |
| **Bookings & Registrations** | Melihat booking, kontak traveler, tujuan, tanggal, jumlah orang, preferensi, dan status. Data awal di database development berisi booking contoh. |
| **Trip readiness** | Membandingkan jumlah tempat contoh dengan minimum 8 dan kapasitas 12. Ini indikator untuk keputusan crew, bukan konfirmasi trip otomatis. |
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

Ping bisa dikirim ulang. Dalam mock mode, pesannya tidak sampai ke traveler meskipun UI menandai aksi ping. Mencapai 8 pendaftar juga belum otomatis mengonfirmasi keberangkatan; crew tetap perlu mengecek kesiapan event, biaya, dan logistik.

## Kesenjangan bisnis yang perlu ditutup sebelum trip sungguhan

1. **Identitas dan kepercayaan crew** — tampilkan nama, foto, pengalaman yang relevan, peran masing-masing, cara menghubungi crew, serta siapa yang bertanggung jawab selama perjalanan.
2. **Aturan minimum peserta** — tentukan batas waktu mencapai 8 orang, kapan keputusan jadi/jalan dibuat, bagaimana pembatalan dan pengembalian dana jika minimum tidak tercapai, serta bagaimana menangani peserta yang batal.
3. **Penawaran yang jelas** — rincikan harga final, apa yang termasuk/tidak termasuk, mata uang, tiket event, akomodasi, transport, dan biaya tambahan sebelum menerima pembayaran.
4. **Itinerary dan perubahan** — tandai komitmen tetap dan aktivitas fleksibel, siapa yang memutuskan perubahan, serta cara menyampaikan perubahan ke semua peserta.
5. **Operasi grup** — sediakan grup komunikasi, titik kumpul, kontak darurat, informasi keselamatan, kebutuhan khusus, dan alur eskalasi saat ada masalah.
6. **Transaksi dan data live** — sambungkan pembayaran dan refund, hindari overselling saat dua orang booking bersamaan, dan jangan tampilkan angka contoh sebagai ketersediaan nyata.
7. **Bukti pengalaman** — setelah trip berjalan, kumpulkan ulasan yang terverifikasi dan foto dengan persetujuan peserta. Itu membantu membangun kepercayaan tanpa klaim pemasaran yang belum terbukti.

Versi aplikasi saat ini sudah menampilkan aturan grup kecil, fleksibilitas itinerary, dan progres minimum di dashboard. Daftar di atas adalah pekerjaan produk/operasional berikutnya; fitur-fitur tersebut belum otomatis disediakan aplikasi.

### Catatan dari referensi JoinMyTrip

Halaman [contoh trip Thailand JoinMyTrip](https://www.joinmytrip.com/en/trips/-thailands-schuonste-straende--10-13-tage-krabi-koh-tao-koh-phangan--NTZC) membantu menunjukkan bagaimana detail trip dapat menjawab pertanyaan traveler sebelum mereka reserve: siapa leader-nya, seperti apa rutenya, apa yang termasuk, dan bagaimana bertanya. YoloTrips mengadopsi struktur informasinya, bukan menyalin teks atau asetnya.

Yang sudah ditambahkan di YoloTrips: **View trip** menuju halaman detail, lokasi dan peta area, ringkasan ukuran grup, kartu contoh **Trip leader & crew**, foto ilustrasi pada hari itinerary, itinerary fleksibel, penjelasan minimum keberangkatan, FAQ, dan CTA ke data traveler. Form menyediakan pilihan opt-in roster; nama depan dan vibe saja yang ditampilkan, sementara kontak tetap privat. Admin dapat melihat status persetujuannya. Nama dan bio leader/guide masih dummy; itinerary memakai foto destinasi yang sama sampai crew mengunggah foto aktivitas spesifik. Yang masih perlu diisi sebelum trip nyata:

1. Galeri beberapa foto asli untuk setiap trip dan foto yang sesuai dengan tiap hari; sekarang hanya ada satu cover destinasi contoh.
2. Profil crew yang sebenarnya untuk tiap keberangkatan: nama, foto, pengalaman, peran, dan bukti/label verifikasi yang valid. Traveler roster dapat ditambahkan terpisah nanti jika produk memang ingin memperkenalkan peserta sebelum trip.
3. Peta rute dengan titik per hari dan titik kumpul; peta saat ini hanya menunjukkan area destinasi.
4. Rincian harga, inclusions/exclusions, aturan perubahan, pembatalan, dan refund untuk tiap keberangkatan.
5. Tanya jawab yang benar-benar mengirim pertanyaan ke crew serta menampilkan jawabannya.
6. Reserve live dengan pembayaran/DP, kebijakan pembatalan yang tampil jelas, dan konfirmasi keberangkatan setelah minimum tercapai.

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

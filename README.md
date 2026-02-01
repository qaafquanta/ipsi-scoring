# IPSI Scoring - Sistem Penjurian Pencak Silat Realtime

Sistem penjurian pencak silat realtime dengan 3 tipe device: Tablet Juri (scoring), Tablet Dewan (violations), dan TV Display (spectator view).

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Prisma ORM** (dengan adapter Neon untuk Supabase)
- **Supabase** (PostgreSQL + Realtime)
- **Tailwind CSS 4**
- **shadcn/ui**

## Prerequisites

- Node.js 18+
- npm atau pnpm
- Akun Supabase (gratis: [supabase.com](https://supabase.com))

## Setup

### 1. Clone dan Install Dependencies

```bash
cd ipsi-scoring
npm install
```

### 2. Setup Supabase

1. Buat project baru di [Supabase Dashboard](https://supabase.com/dashboard)
2. Salin kredensial dari **Project Settings > API**:
   - Project URL
   - anon/public key
3. Salin connection string dari **Project Settings > Database**:
   - URI Connection string (untuk migrations)

### 3. Konfigurasi Environment Variables

Salin `.env.example` ke `.env`:

```bash
cp .env.example .env
```

Edit `.env` dengan kredensial Supabase Anda:

```env
# Database - Supabase PostgreSQL
DATABASE_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# Supabase Realtime
NEXT_PUBLIC_SUPABASE_URL="https://[YOUR-PROJECT-REF].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key-here"
```

### 4. Setup Database

```bash
# Generate Prisma client
npx prisma generate

# Push schema ke database
npx prisma db push
```

### 5. Enable Supabase Realtime

1. Buka Supabase Dashboard
2. Pergi ke **Database > Replication**
3. Enable replication untuk tabel `Match`

### 6. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000/admin](http://localhost:3000/admin)

## Halaman

| URL | Fungsi | Device |
|-----|--------|--------|
| `/admin` | Dashboard manajemen pertandingan | Desktop/Tablet |
| `/juri/[matchId]` | Panel juri untuk scoring | Tablet |
| `/dewan/[matchId]` | Panel dewan untuk pelanggaran | Tablet |
| `/display/[matchId]` | Layar penonton | TV/Monitor |

## Sistem Scoring

- **Pukulan**: 1 poin
- **Tendangan**: 2 poin

## Sistem Pelanggaran (Hierarkis)

1. **Binaan**: Limit 2, yang ke-3 otomatis menjadi Teguran
2. **Teguran**: Limit 2, yang ke-3 otomatis menjadi Peringatan
3. **Peringatan**: Langsung tercatat

## Fitur

- ✅ Realtime sync antar semua device
- ✅ Scoring pukulan dan tendangan
- ✅ Sistem pelanggaran hierarkis
- ✅ Verifikasi jatuhan oleh juri
- ✅ UI optimized untuk tablet dan TV
- ✅ Dark mode untuk layar display

## Penggunaan

### 1. Buat Pertandingan Baru

1. Buka `/admin`
2. Isi nama fighter sudut merah dan biru
3. Klik "Buat Pertandingan"

### 2. Setup Device

Buka URL masing-masing di device yang sesuai:

- **Tablet Juri 1-3**: `/juri/[matchId]`
- **Tablet Dewan**: `/dewan/[matchId]`
- **TV Display**: `/display/[matchId]`

### 3. Scoring (Tablet Juri)

- Tekan tombol besar untuk mencatat pukulan/tendangan
- Modal verifikasi muncul otomatis saat ada request jatuhan

### 4. Pelanggaran (Tablet Dewan)

- Tekan tombol pelanggaran yang sesuai
- Auto-upgrade otomatis (Binaan × 3 → Teguran)
- Untuk jatuhan, tekan "Minta Verifikasi Juri"

### 5. Akhiri Pertandingan

Kembali ke `/admin` dan tekan "Akhiri" pada pertandingan

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint
npm run lint
```

## Troubleshooting

### Realtime tidak bekerja

1. Pastikan Realtime enabled di Supabase Dashboard
2. Cek apakah `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` sudah benar
3. Refresh halaman

### Database error

1. Pastikan `DATABASE_URL` menggunakan format yang benar
2. Jalankan `npx prisma generate` ulang
3. Jalankan `npx prisma db push` untuk sync schema

## License

MIT

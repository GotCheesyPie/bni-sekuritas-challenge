# Price Summary Card — BNI Sekuritas Challenge

Aplikasi React sederhana yang menampilkan ringkasan harga saham menggunakan data dari Alpha Vantage API (`TIME_SERIES_DAILY`).

## Fitur Utama
- **Ringkasan Harga Saham**: Menampilkan data *Open, High, Low, Previous Close, Volume, Change,* dan *Change Percentage*.
- **Indikator Warna Dinamis**: Perubahan harga ditandai warna hijau (naik `▲`) atau merah (turun `▼`).
- **Stock Switcher**: Dropdown untuk memilih simbol saham yang tersedia di Alpha Vantage:
  - `BBCA` — JPMorgan BetaBuilders Canada ETF
  - `TLK` — Telkom Indonesia
  - `EIDO` — iShares MSCI Indonesia ETF
  - `IDX` — VanEck Indonesia Index ETF
- **LocalStorage Caching**: Menyimpan data API terbaru ke cache browser. Jika API terkena rate limit, data terakhir dari cache akan ditampilkan.
- **Fallback Dummy Data**: Jika cache juga tidak tersedia, aplikasi menampilkan data hardcoded agar tidak crash.
- **Warning Alert**: Menampilkan pemberitahuan jika data yang ditampilkan bukan dari API langsung (rate limit/error).
- **Panel Debug API**: Menampilkan raw JSON response dari API di bawah kartu untuk memudahkan pemantauan.
- **Logo Saham Dinamis**: Menampilkan logo di samping simbol saham (file PNG di folder `public/`).

## Tech Stack
- **React 19** + **Vite 8**
- **Vanilla CSS**
- **Alpha Vantage API** (`TIME_SERIES_DAILY`)

## Struktur Proyek
```
src/
├── App.jsx                         # Komponen utama, render card + debug panel
├── index.css                       # Style global (font, background)
├── main.jsx                        # Entry point React
├── components/
│   ├── PriceSummaryCard.jsx        # Kartu ringkasan harga saham
│   ├── PriceSummaryCard.css        # Style kartu
│   ├── StockSwitcher.jsx           # Dropdown pilihan saham
│   └── StockSwitcher.css           # Style dropdown
├── hooks/
│   └── useStockData.js             # Custom hook untuk fetch & transform data
└── services/
    └── alphaVantage.js             # Service layer: fetch API, cache, fallback
```

## Cara Menjalankan

### 1. Instalasi
```bash
cd bni-sekuritas-challenge
npm install
```

### 2. Konfigurasi API Key
Buat file `.env` di root proyek:
```env
VITE_ALPHA_VANTAGE_KEY=MASUKKAN_API_KEY_ANDA
```
Daftarkan API Key gratis di [Alpha Vantage](https://www.alphavantage.co/support/#api-key). Limit: 25 request/hari.

### 3. Jalankan
```bash
npm run dev
```
Buka `http://localhost:5173/` di browser.

## Catatan Penting
- **Rate Limit**: Alpha Vantage free tier hanya 25 request per hari. Setiap refresh halaman atau pergantian saham = 1 request.
- **Fallback**: Saat rate limit tercapai, aplikasi otomatis menampilkan data dari cache atau dummy tanpa crash. Notifikasi kuning akan muncul di bawah kartu.

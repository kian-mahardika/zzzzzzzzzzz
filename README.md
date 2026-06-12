# Warning Capsule Interactive Prototype

Prototype mobile web interaktif Warning Capsule berbasis Next.js App Router.

## Cara menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Cara build

```bash
npm run build
npm run start
```

## Cara deploy ke Vercel

1. Upload project root ke GitHub. Root harus langsung berisi `package.json`, `app/`, `next.config.mjs`, dan `vercel.json`.
2. Jangan upload `node_modules`.
3. Di Vercel, pilih repository ini.
4. Framework Preset: **Next.js**.
5. Root Directory: kosongkan / gunakan root repository.
6. Build Command: `npm run build`.
7. Install Command sudah dipaksa di `vercel.json`: `npm install --no-package-lock --registry=https://registry.npmjs.org/`.

## Catatan

Prototype ini memakai data dummy dan mock map berbasis CSS/SVG. Belum terhubung ke backend, database, device asli, Google Maps API, Firebase, atau API eksternal.

Versi ini sengaja tidak menyertakan `package-lock.json` untuk menghindari lockfile hasil environment lokal yang bisa membuat Vercel gagal saat `npm install`.

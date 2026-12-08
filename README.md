# porfolio-page

Halaman portofolio pribadi Rivan Alfatoni berbasis React, TypeScript, dan Vite dengan tata letak editorial hangat serta tema terang/gelap.

## Cara Menjalankan

```bash
npm install --include=optional
npm run dev
```

Perintah lain yang tersedia:

```bash
npm run build   # Kompilasi TypeScript dan bundle produksi ke dist/
npm run lint    # Menjalankan pemeriksaan oxlint
npm run preview # Meninjau hasil build produksi secara lokal
```

## Menyesuaikan Data & Aset

1. **Profil, pendidikan, penghargaan, pengalaman, keterampilan, dan kontak**: sunting `src/data/portfolio.ts`.
2. **Daftar karya dan rincian studi kasus**: sunting `public/data/projects.json`.
3. **Foto profil dan pratinjau proyek**: foto profil berada di `public/profile-rivan.jpg` dan pratinjau SIPENA berada di `public/project-sipena.jpg`.
4. **Dokumentasi desain**: lihat `DESIGN.md` dan `src/styles/tokens.css`.

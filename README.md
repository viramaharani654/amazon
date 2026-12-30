# AmazStore.id — Siap Upload ke GitHub & GitHub Pages

Struktur repo ini sudah disiapkan agar `index.html`, `assets/`, dan `admin/` berada langsung di **root repository** (bukan di dalam subfolder bersarang), lengkap dengan `.nojekyll` dan workflow GitHub Actions opsional.

## Cara Upload ke GitHub (Via Browser / Web UI)
1. Buat repository baru di GitHub (misalnya `amazstore-marketplace`, set **Public** jika ingin GitHub Pages gratis).
2. Ekstrak file ZIP ini di komputer/HP Anda.
3. Di halaman repo GitHub, klik **Add file → Upload files**.
4. Drag & drop seluruh isi di dalam folder `github_ready_marketplace` (termasuk `index.html`, `product.html`, `cart.html`, `orders.html`, `admin/`, `assets/`, `.nojekyll`).
5. Klik **Commit changes**.

## Cara Upload via Git / Terminal (Ubuntu / Linux)
```bash
unzip paket-web-marketplace-github.zip
cd github_ready_marketplace
git init
git branch -M main
git add .
git commit -m "Initial marketplace commit"
git remote add origin https://github.com/USERNAME_ANDA/NAMA_REPO.git
git push -u origin main
```

## Aktifkan GitHub Pages
- **Opsi 1 (Paling Mudah):** Buka **Settings → Pages → Build and deployment → Source**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu **Save**.
- **Opsi 2 (GitHub Actions):** Workflow `.github/workflows/pages.yml` sudah tersedia; cukup ubah **Source** di **Settings → Pages** menjadi **GitHub Actions**.

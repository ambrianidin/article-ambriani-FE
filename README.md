# Sharing Vision — Test Frontend (Dashboard Article)

Dashboard artikel dengan **React 19 + TypeScript + Vite**, mengonsumsi REST API dari
repo `sharing-vision-BE`.

## Menjalankan

Backend harus berjalan lebih dulu di `http://localhost:8080`.

```bash
npm install
npm run dev
```

Aplikasi terbuka di `http://localhost:5173`.

Kalau backend berada di alamat lain, buat berkas `.env`:

```
VITE_API_URL=http://localhost:8080
```

## Halaman

### All Posts (`/`)

Tiga tab — **Published**, **Drafts**, **Trashed** — masing-masing menampilkan tabel
berisi *title*, *category*, dan *action*.

Kolom action berisi dua icon:

- **Edit** — membuka halaman edit article
- **Trash** — pada tab Published & Drafts, article dipindahkan ke tab Trashed dengan
  mengubah statusnya menjadi `thrash`; pada tab Trashed, article dihapus permanen
  setelah konfirmasi

### Add New (`/posts/new`)

Form berisi Title, Content, dan Category dengan tombol **Publish** dan **Draft**.
Tombol menentukan status yang dikirim ke server.

### Edit Article (`/posts/:id/edit`)

Menampilkan title, content, dan category yang dapat diubah, dengan tombol **Publish**
dan **Draft** yang sama.

### Preview (`/preview`)

Menampilkan article berstatus `publish` dalam tampilan blog, dilengkapi pagination.

## Validasi

Aturan yang sama persis dengan backend diterapkan juga di sisi client, lengkap dengan
penghitung karakter langsung di bawah setiap field:

| Field | Aturan |
|---|---|
| Title | wajib, minimal 20 karakter |
| Content | wajib, minimal 200 karakter |
| Category | wajib, minimal 3 karakter |

Validasi client hanya untuk kenyamanan pengguna. Backend tetap memvalidasi ulang, dan
pesan error dari server ditampilkan di field yang bersangkutan.

## Struktur

```
src/api/articles.ts      seluruh pemanggilan HTTP (axios) + penyeragaman error
src/types.ts             tipe Article, ArticlePayload, Status
src/validation.ts        aturan validasi, dipakai bersama oleh form Add & Edit
src/components/          ArticleForm, Pagination, Icons
src/pages/               AllPosts, AddNew, EditArticle, Preview
src/App.tsx              layout sidebar + definisi route
```

## Pagination

Backend mengirim jumlah total baris lewat response header `X-Total-Count`, sehingga
jumlah halaman dihitung tanpa perlu mengambil seluruh data terlebih dahulu.
All Posts menampilkan 5 baris per halaman, Preview 3 artikel per halaman.

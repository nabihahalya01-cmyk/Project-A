# Proyek Golang - Backend

Panduan ini menjelaskan cara mengunduh Go, menginstal `compiledaemon`, dan menjalankan aplikasi backend di sistem lokal Anda.

## Prasyarat

1. **Go** (Golang) harus terinstal di sistem Anda.
2. **compiledaemon** untuk memantau perubahan file dan menjalankan kode secara otomatis.

---

## 1. Instalasi Go (Golang)

### 1.1. Unduh dan Instal Go
Untuk mengunduh dan menginstal Go, ikuti langkah-langkah berikut:

- Kunjungi situs resmi Go: [https://golang.org/dl/](https://golang.org/dl/)
- Pilih installer yang sesuai dengan sistem operasi Anda:
  - **Windows**: Unduh installer `.msi` dan ikuti petunjuk instalasi.
  - **macOS**: Gunakan installer `.pkg`.
  - **Linux**: Unduh paket tarball dan ikuti [petunjuk instalasi untuk Linux](https://golang.org/doc/install#tarball).
  
### 1.2. Verifikasi Instalasi Go
Setelah Go terinstal, verifikasi instalasi dengan menjalankan perintah berikut di terminal atau command prompt:

```bash
go version
```
Perintah ini akan menampilkan versi Go yang terinstal.

---

## 2. Instalasi compiledaemon

### 2.1. Menginstal compiledaemon
`compiledaemon` adalah alat untuk memantau perubahan file dan menjalankan program Go secara otomatis saat ada perubahan. Anda dapat menginstalnya menggunakan perintah Go berikut:

```bash
go install [github.com/rakyll/compiledaemon@latest](https://github.com/rakyll/compiledaemon@latest)
```

### 2.2. Verifikasi Instalasi compiledaemon
Setelah instalasi selesai, periksa apakah `compiledaemon` berhasil diinstal dengan perintah berikut:

```bash
compiledaemon --version
```
Jika instalasi berhasil, Anda akan melihat versi `compiledaemon` yang terinstal.

---

## 3. Mengelola Dependensi (go mod)

Jika proyek Anda menggunakan Go modules (dengan file `go.mod`), Anda dapat mengelola dependensi proyek dengan menjalankan perintah berikut:

### 3.1. Unduh Dependensi
Untuk mengunduh semua dependensi yang terdaftar di file `go.mod` dan membersihkan yang tidak digunakan, jalankan perintah berikut:

```bash
go mod tidy
```
Perintah ini akan memastikan bahwa semua dependensi yang diperlukan tersedia dan file `go.sum` diperbarui.

---

## 4. Menjalankan Aplikasi

### 4.1. Menjalankan aplikasi secara manual
Jika Anda ingin menjalankan aplikasi tanpa menggunakan `compiledaemon`, Anda dapat menggunakan perintah berikut untuk menjalankan aplikasi Go:

```bash
go run main.go
```
> **Catatan:** Pastikan Anda berada di direktori/folder yang berisi file `main.go`.

### 4.2. Menjalankan aplikasi dengan compiledaemon
Untuk menjalankan aplikasi dengan `compiledaemon`, yang akan memantau perubahan file dan menjalankan aplikasi otomatis, gunakan perintah berikut:

```bash
compiledaemon --command="go run main.go"
```
Dengan perintah ini, setiap kali Anda melakukan perubahan pada file Go, `compiledaemon` akan mengkompilasi dan menjalankan kembali aplikasi secara otomatis.
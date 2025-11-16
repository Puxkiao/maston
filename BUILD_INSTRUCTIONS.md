# INSTRUKSI BUILD EXECUTABLE (.EXE)

## Cara Membuat File .exe dari Program CLI

### Metode 1: Menggunakan pkg (Recommended)

#### Langkah 1: Install pkg secara global
```bash
npm install -g pkg
```

#### Langkah 2: Build executable untuk Windows
```bash
pkg number-converter-cli.js --targets node18-win-x64 --output dist/number-converter.exe
```

#### Opsi Build untuk Platform Lain:
```bash
# Windows 64-bit
pkg number-converter-cli.js --targets node18-win-x64 --output dist/number-converter-win.exe

# Linux 64-bit
pkg number-converter-cli.js --targets node18-linux-x64 --output dist/number-converter-linux

# macOS 64-bit
pkg number-converter-cli.js --targets node18-macos-x64 --output dist/number-converter-macos
```

#### Langkah 3: Test executable
```bash
cd dist
./number-converter.exe
```

---

### Metode 2: Menggunakan nexe

#### Langkah 1: Install nexe
```bash
npm install -g nexe
```

#### Langkah 2: Build executable
```bash
nexe number-converter-cli.js -o number-converter.exe -t windows-x64
```

---

### Metode 3: Menggunakan Node.js SEA (Single Executable Applications) - Node 20+

#### Langkah 1: Buat file konfigurasi sea-config.json
```json
{
  "main": "number-converter-cli.js",
  "output": "sea-prep.blob",
  "disableExperimentalSEAWarning": true
}
```

#### Langkah 2: Generate blob
```bash
node --experimental-sea-config sea-config.json
```

#### Langkah 3: Copy node executable
```bash
# Windows
copy %NODE_HOME%\node.exe number-converter.exe

# Linux/Mac
cp $(command -v node) number-converter
```

#### Langkah 4: Inject blob
```bash
# Windows (requires postject)
npx postject number-converter.exe NODE_SEA_BLOB sea-prep.blob --sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2
```

---

## Troubleshooting

### Error: "pkg: command not found"
**Solusi**: Install pkg secara global
```bash
npm install -g pkg
```

### Error: "Permission denied"
**Solusi**: Tambahkan permission execute
```bash
chmod +x number-converter.exe
```

### File .exe terlalu besar
**Solusi**: Gunakan compression atau UPX
```bash
npm install -g upx
upx --best number-converter.exe
```

---

## Verifikasi Build

Setelah build berhasil, test executable dengan:

```bash
# Windows
number-converter.exe

# Linux/Mac
./number-converter
```

Program harus menampilkan menu interaktif untuk konversi sistem bilangan.

---

## Catatan Penting

1. **File .exe hanya untuk Windows**. Untuk Linux/Mac, build tanpa ekstensi .exe
2. **Ukuran file**: Executable akan berukuran ~40-50MB karena menyertakan Node.js runtime
3. **Antivirus**: Beberapa antivirus mungkin flag file .exe baru. Ini normal untuk executable yang di-bundle
4. **Node Version**: Pastikan menggunakan Node.js versi 18 atau lebih baru

---

## Distribusi

Setelah build berhasil, Anda dapat mendistribusikan file .exe tanpa perlu:
- Install Node.js
- Install dependencies
- Source code

File .exe adalah standalone executable yang dapat langsung dijalankan.

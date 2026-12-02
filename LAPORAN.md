# Laporan Pertemuan 11 - GitHub Actions (CI)

Repository: ISI_TAUTAN_REPO_GITHUB_ANDA

## Workflow

`.github/workflows/ci.yml` - event: push & pull_request. Job `quality-check` (ubuntu-latest) menjalankan:
checkout -> setup-bun -> `bun ci` -> `bun run typecheck` -> `bun test` -> `bun run lint`.

## Investigasi pipeline gagal

Format: gejala -> bukti -> penyebab -> perubahan -> hasil ulang.

### Kasus 1 - Test gagal (commit c80b83a, diperbaiki revert 0c81b69)

- Gejala: step "Jalankan pengujian" merah.
- Bukti: test `total mengalikan harga dan jumlah`, `Expected: 300000`, `Received: 150002` (tests/product.test.ts:5).
- Penyebab: `total()` di src/product.ts diubah menjadi `price + qty`.
- Perbaikan: kembalikan menjadi `price * qty`. Hasil: 3 pass, 0 fail.

### Kasus 2 - Type check gagal (commit d7ec38d, diperbaiki revert 5c7cb1d)

- Bukti: `src/product.ts(20,59): error TS2322: Type 'string' is not assignable to type 'number'.`
- Penyebab: `price: '150000'` (string) padahal `Product.price` bertipe number.
- Perbaikan: hapus/ubah menjadi angka `150000`. Hasil: `tsc --noEmit` tanpa error.

### Kasus 3 - Lint gagal (commit 520318c, diperbaiki revert 8c26320)

- Bukti: Biome `lint/correctness/noUnusedVariables` ("productName is unused") + error format (`const   productName="Keyboard"`).
- Penyebab: variabel tidak terpakai dan format tidak rapi.
- Perbaikan: hapus variabel / `biome check --write`. Aturan Biome TIDAK diubah.

### Temuan tambahan

Setelah revert, lint sempat gagal karena line ending CRLF (Git di Windows) vs LF yang diminta Biome.
Perbaikan: `.gitattributes` berisi `* text=auto eol=lf`.

## Refleksi

1. **Mengapa tetap perlu CI?** Laptop developer bisa berbeda lingkungan, dan tes bisa lupa dijalankan. CI berjalan konsisten di runner bersih pada setiap event dan hasilnya tercatat.
2. **Di mana mencari bukti?** Repository -> Actions -> workflow run -> job -> step merah -> baca baris log.
3. **Apa batasnya?** Hijau hanya berarti hal yang diprogram untuk diperiksa lolos. Fitur tanpa tes, salah paham kebutuhan, dan integrasi database yang belum diuji tidak terdeteksi.

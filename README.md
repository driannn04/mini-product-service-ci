# mini-product-service

Mini Product Service (Bun + TypeScript) dengan pemeriksaan otomatis GitHub Actions.

## Struktur

- `index.ts` - server (halaman `/` dan API `/products`)
- `src/` - tipe dan data produk
- `tests/` - pengujian (`bun test`)
- `compose.yaml` - layanan `app` dan `db` (MySQL)
- `.github/workflows/ci.yml` - workflow CI

## Perintah

```bash
bun install
bun run start      # jalankan server di :3000
bun run typecheck  # tsc --noEmit
bun test           # pengujian
bun run lint       # biome check .
docker compose up --build
```

CI menjalankan: `bun ci` -> typecheck -> test -> lint pada setiap push dan pull request.
Laporan investigasi: lihat `LAPORAN.md`.

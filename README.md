# AI TypeScript Tugas 01

Proyek TypeScript sederhana untuk mencoba beberapa pola penggunaan LLM:

- `src/case01.ts`: routing intent customer support ke instruksi agent yang sesuai.
- `src/case02.ts`: ekstraksi keputusan, risiko, dan action item dari transkrip meeting memakai structured output.
- `src/case03.ts`: pencarian profil perusahaan dengan Tavily, lalu diringkas dalam format terstruktur.

## Persiapan

Install dependency dengan pnpm:

```bash
pnpm install
```

Salin `.env.example` menjadi `.env`, lalu isi API key yang dibutuhkan:

```env
OPENAI_API_KEY=
TAVILY_API_KEY=
```

## Menjalankan Case

```bash
pnpm case01
pnpm case02
pnpm case03
```

Untuk cek tipe TypeScript:

```bash
pnpm typecheck
```

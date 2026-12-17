# Ringkasan proyek (handoff)

## 1. Game: Pulau Pemancingan RPG - Edisi Kitsune
Game canvas 2D vanilla JS + Tailwind, dipisah jadi beberapa file untuk gampang diedit.

Folder kerja: scratchpad/split4/
- index.html: markup, load tailwind.css, game.css, console-filter.js, lalu polyfills.js, data.js, game.js. Ada fallback loader: kalau salah satu file JS belum jalan dalam 1,5 detik, dia coba fetch ulang dan tampilkan "Gagal muat <file>" di #load-msg.
- game.js: seluruh logika game, dibungkus window.__runGame(() => {...}). Berisi karakter, memancing, drawing, badge nama, bridge, tooltip long-press, fullscreen.
- data.js: katalog (ROD_CATALOG, ITEM/GEAR/COSTUME, FISH_CATALOG, RARITY_META, QUEST_CHAIN, ISLAND_NPCS, LANDMARKS, RIVER_POINTS, CAMERA_PRESETS) dan path sprite "assets/<nama>.png".
- polyfills.js: roundRect, safeArc, safeEllipse.
- console-filter.js: tombol gear (#dbg-btn) yang buka panel log error, dengan Tutup/Bersihkan/Salin.
- game.css, tailwind.css (Tailwind 3.4.17 inline).
- assets/: 50 PNG sprite (rod_*, item_*, fish_*) + aiko_sheet.png, noi_sheet.png, neko_sheet.png. Sprite sheet 8 kolom x 5 baris.
- Sprite default Sakura tetap inline data URI di game.js (karena getImageData di file:// kena taint).

Fitur yang sudah jalan (lolos tes headless):
- Long-press ~480 ms untuk deskripsi karakter/item (tooltip canvas).
- Fullscreen: requestFullscreen + screen.orientation.lock, fallback rotasi CSS (body.fs-rot).
- Bridge digambar sebagai layer dasar (karakter tidak tembus jembatan).
- Badge nama di layer atas (drawNameBadge pakai beginPath).
- Karakter Neko (dipilih dari menu, sprite dari assets/neko_sheet.png).

Belum terkonfirmasi di HP user (Android):
- Apakah 50 PNG di assets/ ter-load.
- Tombol gear debug, fullscreen, long-press.
- Joran/umpan/kostum/gadget.

Catatan:
- Nama file di HP user: fish_rubah_kitsune.png harus diganti jadi fish_layaran_kitsune.png (belum dikonfirmasi).
- Kalau folder assets/ nanti dipecah lagi per kategori, path di data.js dan neko di game.js harus ikut diubah.
- Sprite Neko: baris 1 depan diam, baris 2 depan jalan, baris 3 samping/belakang, baris 4 memancing (cast, tunggu, makan, dapat ikan). Versi terbaru (neko_sheet.png, sudah dibersihkan) belum terkonfirmasi user karena upload gagal.
- Konsep rapi: data di data.js, logika di game.js, jangan gabung lagi jadi satu HTML kecuali diminta.

## 2. AnimeKu / MikoAnime (web streaming)
- Web streaming anime dengan fitur stiker di chat.
- Stiker ditambahkan lewat panel admin, bukan dari chat.
- Rules Firestore sementara dipakai untuk penambahan stiker dari panel.
- Kode panel admin belum dikirim user (akan dikirim nanti).
- Tidak ada file kode AnimeKu di sesi ini.

## 3. Bluefrin
- [isi: apa ini, file/folder mana, dan struktur yang diharapkan]

## Cara lanjut
- Mulai dari bagian yang user sebut di pesan pertama sesi baru.
- Untuk game: edit file yang relevan saja, jangan satukan ulang file.
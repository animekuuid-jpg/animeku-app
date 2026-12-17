window.__F_DATA = true;
// MODE TES: true = semua kostum, joran, gadget dibuka dan koin banyak. Ubah ke false saat rilis.
const TEST_UNLOCK_ALL = true;
// Skala gambar kimono (sprite) terhadap karakter. Naikkan/turunkan kalau terlalu besar/kecil.
const COSTUME_SPRITE_SCALE = 0.85;
const ICON_ROD = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L18 6"/><path d="M18 6v8"/><path d="M18 14a2 2 0 0 1-4 0"/></svg>';
const ICON_BAIT = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12c3-4 5 4 8 0s5 4 8 0"/></svg>';
const ICON_GADGET = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l5-5"/></svg>';
const ICON_COSTUME = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3l-5 3 2 4 2-1v11h10V9l2 1 2-4-5-3-2 2h-2z"/></svg>';
const ICON_QUEST = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/></svg>';
      const LANDMARKS = {
        plaza:  { x: 1320, y: 850, r: 162 },
        pond:   { x: 640,  y: 870, rx: 210, ry: 155 },
        cave:   { x: 1150, y: 315 },
        shop:   { x: 1685, y: 625 },
        shrine: { x: 1865, y: 880 },
        dock:   { x: 1320, y: 1405 },
        camp:   { x: 1030, y: 645 },
        board:  { x: 1185, y: 715 }
      };
      const RIVER_POINTS = [
        [935, 295],
        [912, 485],
        [895, 680],
        [895, 870],
        [915, 1055],
        [962, 1235],
        [1025, 1400]
      ];
      const CAMERA_PRESETS = [
        { zoom: 0.78, label: 'Luas' },
        { zoom: 1.05, label: 'Normal' },
        { zoom: 0.48, label: 'Peta Penuh' }
      ];
      const ROD_CATALOG = [
        { id: 'kayu', name: "Joran Kayu", short: "Kayu", icon: ICON_ROD, price: 0, luck: 0, reelSpeed: 1.0, sellBonus: 0, unlock: {"type": "none"}, unlockText: "Langsung dapet pas mulai", desc: "Joran kayu sederhana, buat belajar mancing." },
        { id: 'bambu', name: "Joran Bambu", short: "Bambu", icon: ICON_ROD, price: 400, luck: 2, reelSpeed: 1.2, sellBonus: 0, unlock: {"type": "sold", "rarity": "Common", "n": 5}, unlockText: "Jual 5 ikan Common", desc: "Joran bambu ringan, nariknya lebih enteng dikit." },
        { id: 'besi', name: "Joran Besi", short: "Besi", icon: ICON_ROD, price: 1200, luck: 5, reelSpeed: 1.5, sellBonus: 0, unlock: {"type": "sold", "rarity": "Rare", "n": 3}, unlockText: "Jual 3 ikan Rare", desc: "Joran besi kuat, gak gampang patah kalo dapet ikan gede." },
        { id: 'perak', name: "Joran Perak", short: "Perak", icon: ICON_ROD, price: 2500, luck: 8, reelSpeed: 1.8, sellBonus: 0, unlock: {"type": "sold", "rarity": "Epic", "n": 1}, unlockText: "Jual 1 ikan Epic", desc: "Joran perak mengkilap, ikan Rare lebih sering nyangkut." },
        { id: 'emas', name: "Joran Emas", short: "Emas", icon: ICON_ROD, price: 4500, luck: 12, reelSpeed: 2.0, sellBonus: 0.05, unlock: {"type": "sold", "rarity": "Epic", "n": 3}, unlockText: "Jual 3 ikan Epic", desc: "Joran emas mewah, nariknya cepet, bonus jual ikan +5%." },
        { id: 'sakura', name: "Joran Sakura", short: "Sakura", icon: ICON_ROD, price: 6500, luck: 15, reelSpeed: 2.3, sellBonus: 0, unlock: {"type": "caughtAny", "ids": ["belut_sakura", "koi_yin_yang", "ryujin", "naga_laut_sakura"]}, unlockText: "Dapet 1 ikan Kolam Sakura", desc: "Joran pink bunga sakura, ikan di Kolam Sakura lebih gampang dapet." },
        { id: 'kristal_es', name: "Joran Kristal Es", short: "Kristal Es", icon: ICON_ROD, price: 8500, luck: 18, reelSpeed: 2.6, sellBonus: 0, unlock: {"type": "caught", "id": "salmon_es"}, unlockText: "Dapet Salmon Es", desc: "Joran es, bikin ikan jadi lemes pas ditarik, gak banyak berontak." },
        { id: 'api_neraka', name: "Joran Api Neraka", short: "Api Neraka", icon: ICON_ROD, price: 11000, luck: 22, reelSpeed: 3.0, sellBonus: 0, unlock: {"type": "caught", "id": "inferno"}, unlockText: "Dapet Inferno Piranha", desc: "Joran api, nariknya paling cepet, cocok buat ikan galak." },
        { id: 'naga', name: "Joran Naga", short: "Naga", icon: ICON_ROD, price: 14000, luck: 28, reelSpeed: 3.5, sellBonus: 0, unlock: {"type": "caughtRarity", "rarity": "Legendary"}, unlockText: "Dapet 1 ikan Legendary", desc: "Joran naga ungu emas, auranya bikin ikan Legendary mau gigit." },
        { id: 'void_dewa', name: "Joran Void Dewa", short: "Void Dewa", icon: ICON_ROD, price: 18000, luck: 35, reelSpeed: 4.0, sellBonus: 0, unlock: {"type": "caughtRarity", "rarity": "Secret"}, unlockText: "Dapet 1 ikan Secret", desc: "Joran paling dewa, galaksi, bisa narik ikan apa aja, termasuk Secret." },
      ];
      const ROD_SPRITE_SRC = {"kayu": "assets/rod_kayu.png", "bambu": "assets/rod_bambu.png", "besi": "assets/rod_besi.png", "perak": "assets/rod_perak.png", "emas": "assets/rod_emas.png", "sakura": "assets/rod_sakura.png", "kristal_es": "assets/rod_kristal_es.png", "api_neraka": "assets/rod_api_neraka.png", "naga": "assets/rod_naga.png", "void_dewa": "assets/rod_void_dewa.png"};
      const ITEM_SPRITE_SRC = {"cacing": "assets/item_cacing.png", "udang": "assets/item_udang.png", "umpan_sakura": "assets/item_umpan_sakura.png", "umpan_kristal_es": "assets/item_umpan_kristal_es.png", "umpan_void": "assets/item_umpan_void.png", "baju_nelayan": "assets/item_baju_nelayan.png", "baju_raja_laut": "assets/item_baju_raja_laut.png", "baju_sakura": "assets/costom/kimono_depan.png", "kimono_sakura": "assets/costom/kimono_depan.png", "radar": "assets/item_radar.png", "tas_besar": "assets/item_tas_besar.png"};
      const GEAR_CATALOG = [
        { id: 'cacing', kind: 'bait', name: 'Cacing Tanah', icon: ICON_BAIT, price: 50, packQty: 1, biteMult: 1.10, luckBonus: 0, unlock: {type:'none'}, unlockText: 'Langsung ada', desc: 'Umpan paling murah, buat mancing Common.' },
        { id: 'udang', kind: 'bait', name: 'Udang Segar', icon: ICON_BAIT, price: 200, packQty: 1, biteMult: 1.25, luckBonus: 5, unlock: {type:'soldRarity', rarity:'Common', n:3}, unlockText: 'Jual 3 ikan Common', desc: 'Udang segar, ikan Rare lebih suka.' },
        { id: 'umpan_sakura', kind: 'bait', name: 'Umpan Sakura', icon: ICON_BAIT, price: 800, packQty: 1, biteMult: 1.40, luckBonus: 12, unlock: {type:'caughtAny', ids:['belut_sakura','koi_yin_yang','ryujin','naga_laut_sakura']}, unlockText: 'Dapet 1 ikan Kolam Sakura', desc: 'Umpan bunga sakura, wangi, ikan Sakura langsung nyamperin.' },
        { id: 'umpan_kristal_es', kind: 'bait', name: 'Umpan Kristal Es', icon: ICON_BAIT, price: 1500, packQty: 1, biteMult: 1.55, luckBonus: 18, unlock: {type:'caught', id:'salmon_es'}, unlockText: 'Dapet Salmon Es', desc: 'Umpan es, bikin ikan Epic kedinginan jadi gampang ketangkep.' },
        { id: 'umpan_void', kind: 'bait', name: 'Umpan Void', icon: ICON_BAIT, price: 3000, packQty: 1, biteMult: 1.75, luckBonus: 30, unlock: {type:'caughtRarity', rarity:'Secret'}, unlockText: 'Dapet 1 ikan Secret', desc: 'Umpan galaksi, ikan Secret aja mau gigit.' },
        { id: 'radar', kind: 'gadget', name: 'Radar Ikan', icon: ICON_GADGET, price: 3500, unlock: {type:'soldRarity', rarity:'Epic', n:1}, unlockText: 'Jual 1 ikan Epic', desc: 'Radar biru, nebak rarity ikan yang mau gigit (? / ! / !!).' },
        { id: 'tas_besar', kind: 'gadget', name: 'Tas Besar Nelayan', icon: ICON_GADGET, price: 2000, unlock: {type:'soldAny', n:10}, unlockText: 'Jual 10 ikan', desc: 'Tas muat 30 ikan (awal cuma 15 ikan).' }
      ];
      const COSTUME_CATALOG = [
        { id: 'kimono_sakura', name: 'Kimono Sakura', icon: ICON_COSTUME, price: 3000, bonusText: 'Kimono Pink Sakura', primary: '#ec4899', secondary: '#fce7f3', accent: '#be185d', sprite: false, pattern: 'sakura', top: 'kimono', bottom: null, fx: 'petal' },
        { id: 'shrine_miko', top: 'kimono', bottom: null, name: 'Jubah Miko Asli',        icon: ICON_COSTUME, price: 0,    bonusText: 'Pakaian Kuil Klasik',      primary: '#dc2626', secondary: '#ffffff', accent: '#eab308', hat: 'crown',  aura: 'none',    desc: 'Jubah pendeta kuil merah-putih dengan lengan lebar & mahkota emas.' },
        { id: 'forest_explorer', top: 'jacket', bottom: 'pants', name: 'Petualang Pulau',        icon: ICON_COSTUME, price: 0,    bonusText: 'Setelan Jelajah Pulau',    primary: '#16a34a', secondary: '#fef3c7', accent: '#0284c7', hat: 'none',   aura: 'none',    desc: 'Setelan hijau segar untuk menjelajahi hutan & pantai.' },
        { id: 'baju_nelayan', top: 'tshirt', bottom: 'pants', fx: 'wave', name: 'Baju Nelayan', icon: ICON_COSTUME, price: 1000, bonusText: '+10% Jual & +0.2x Tarik', primary: '#2563eb', secondary: '#fef3c7', accent: '#92400e', hat: 'straw', aura: 'none', sellBonus: 0.10, reelBonus: 0.2, unlock: {type:'soldAny', n:5}, unlockText: 'Jual 5 ikan', desc: 'Baju nelayan biasa, ada kantong banyak buat nyimpen ikan.' },
        { id: 'baju_sakura', top: 'jacket', bottom: 'skirt', fx: 'petal', name: 'Baju Sakura', icon: ICON_COSTUME, price: 5000, bonusText: '+15% Jual, +10% Luck & Aura Sakura', primary: '#ec4899', secondary: '#fce7f3', accent: '#a855f7', hat: 'sakura', aura: 'sakura', sellBonus: 0.15, luckBonus: 10, unlock: {type:'caught', id:'koi_yin_yang'}, unlockText: 'Dapet Koi Yin Yang', desc: 'Kimono sakura, kalo dipake di Kolam Sakura, ikan lebih gampang gigit.' },
        { id: 'baju_raja_laut', top: 'jacket', bottom: 'pants', fx: 'sparkle', name: 'Baju Raja Laut', icon: ICON_COSTUME, price: 12000, bonusText: '+25% Jual, +0.5x Tarik & +15% Luck', primary: '#6b21a8', secondary: '#fef3c7', accent: '#eab308', hat: 'crown', aura: 'none', sellBonus: 0.25, reelBonus: 0.5, luckBonus: 15, unlock: {type:'caughtRarity', rarity:'Legendary'}, unlockText: 'Dapet 1 ikan Legendary', desc: 'Baju raja laut ungu emas, ikan pada hormat kalo lu pake ini.' }
      ];
      const FISH_CATALOG = [
        { id: 'crystal_gurame', name: "Crystal Gurame", habitat: 'Kolam', rarity: 'Common', color: '#64748b', belly: '#f8fafc', fin: '#1e293b', price: 500, minW: 1.0, maxW: 4.0, desc: "Gurame bening kayak kaca, permata di jidatnya nyala kalo kena cahaya." },
        { id: 'nila_pelangi', name: "Nila Pelangi", habitat: 'Kolam', rarity: 'Common', color: '#64748b', belly: '#f8fafc', fin: '#1e293b', price: 300, minW: 0.5, maxW: 2.0, desc: "Nila biasa tapi sisiknya pelangi kalo kena matahari." },
        { id: 'mujair_batu', name: "Mujair Batu", habitat: 'Sungai', rarity: 'Common', color: '#64748b', belly: '#f8fafc', fin: '#1e293b', price: 250, minW: 0.5, maxW: 1.5, desc: "Mujair keras kepala, mukanya jutek kayak batu." },
        { id: 'wader_emas', name: "Wader Emas", habitat: 'Sungai', rarity: 'Common', color: '#64748b', belly: '#f8fafc', fin: '#1e293b', price: 400, minW: 0.2, maxW: 0.5, desc: "Ikan kecil emas, sering bergerombol, gampang ditangkep." },
        { id: 'lele_jumbo', name: "Lele Jumbo", habitat: 'Kolam', rarity: 'Common', color: '#64748b', belly: '#f8fafc', fin: '#1e293b', price: 600, minW: 2.0, maxW: 8.0, desc: "Lele gede, kumisnya panjang banget, dagingnya tebel." },
        { id: 'bandeng_perak', name: "Bandeng Perak", habitat: 'Pantai', rarity: 'Common', color: '#64748b', belly: '#f8fafc', fin: '#1e293b', price: 500, minW: 1.0, maxW: 3.0, desc: "Bandeng yang sisiknya perak mengkilap kayak cermin." },
        { id: 'gabus_merah', name: "Gabus Merah", habitat: 'Sungai', rarity: 'Common', color: '#64748b', belly: '#f8fafc', fin: '#1e293b', price: 700, minW: 1.0, maxW: 4.0, desc: "Gabus merah hitam, galak kalo diganggu." },
        { id: 'volt', name: "Volt Catfish", habitat: 'Sungai', rarity: 'Rare', color: '#0284c7', belly: '#f8fafc', fin: '#1e293b', price: 2000, minW: 2.0, maxW: 6.0, desc: "Lele yang kumisnya nyetrum, kalo dipegang rasanya kayak kesetrum dikit." },
        { id: 'sora', name: "Sora Whale", habitat: 'Pantai', rarity: 'Rare', color: '#0284c7', belly: '#f8fafc', fin: '#1e293b', price: 2500, minW: 10.0, maxW: 20.0, desc: "Paus mini yang suka melayang di atas air pas cuaca cerah." },
        { id: 'kerapu_bulan', name: "Kerapu Bulan", habitat: 'Laut Dalam', rarity: 'Rare', color: '#0284c7', belly: '#f8fafc', fin: '#1e293b', price: 1500, minW: 3.0, maxW: 8.0, desc: "Kerapu ungu, ada bulan sabit di badannya, cuma muncul pas malam." },
        { id: 'kuda_laut_api', name: "Kuda Laut Api", habitat: 'Pantai', rarity: 'Rare', color: '#0284c7', belly: '#f8fafc', fin: '#1e293b', price: 1800, minW: 0.3, maxW: 0.8, desc: "Kuda laut yang badannya kebakar api tapi gak kepanasan di air." },
        { id: 'belut_sakura', name: "Belut Sakura", habitat: 'Kolam', rarity: 'Rare', color: '#0284c7', belly: '#f8fafc', fin: '#1e293b', price: 1600, minW: 1.0, maxW: 3.0, desc: "Belut pink putih, badannya wangi bunga sakura." },
        { id: 'koi_yin_yang', name: "Koi Yin Yang", habitat: 'Kolam', rarity: 'Rare', color: '#0284c7', belly: '#f8fafc', fin: '#1e293b', price: 2200, minW: 2.0, maxW: 5.0, desc: "Koi hitam putih kayak simbol yin yang, gerakannya tenang banget." },
        { id: 'cupang_raja', name: "Cupang Raja", habitat: 'Kolam', rarity: 'Rare', color: '#0284c7', belly: '#f8fafc', fin: '#1e293b', price: 2500, minW: 0.2, maxW: 0.6, desc: "Cupang merah biru, ekornya panjang kayak jubah raja, ada mahkota kecil." },
        { id: 'salmon_es', name: "Salmon Es", habitat: 'Sungai', rarity: 'Rare', color: '#0284c7', belly: '#f8fafc', fin: '#1e293b', price: 2800, minW: 2.0, maxW: 6.0, desc: "Salmon biru es, badannya ada kristal es, dingin kalo dipegang." },
        { id: 'shogun', name: "Shogun Gold", habitat: 'Sungai', rarity: 'Epic', color: '#9333ea', belly: '#f8fafc', fin: '#1e293b', price: 5000, minW: 3.0, maxW: 7.0, desc: "Ikan mas yang pake armor samurai, mukanya selalu jutek kayak bos." },
        { id: 'inferno', name: "Inferno Piranha", habitat: 'Sungai', rarity: 'Epic', color: '#9333ea', belly: '#f8fafc', fin: '#1e293b', price: 6000, minW: 1.0, maxW: 3.0, desc: "Piranha yang siripnya kebakar terus, kalo lambat narik, pancing bisa putus." },
        { id: 'arwana_hitam', name: "Arwana Hitam", habitat: 'Kolam', rarity: 'Epic', color: '#9333ea', belly: '#f8fafc', fin: '#1e293b', price: 5500, minW: 4.0, maxW: 10.0, desc: "Arwana hitam emas, siripnya tajam kayak pedang, galak parah." },
        { id: 'pari_hantu', name: "Pari Hantu", habitat: 'Laut Dalam', rarity: 'Epic', color: '#9333ea', belly: '#f8fafc', fin: '#1e293b', price: 6000, minW: 5.0, maxW: 15.0, desc: "Pari putih transparan, matanya ungu, suka ngilang tiba-tiba." },
        { id: 'gurame_raja', name: "Gurame Raja", habitat: 'Kolam', rarity: 'Epic', color: '#9333ea', belly: '#f8fafc', fin: '#1e293b', price: 5000, minW: 3.0, maxW: 9.0, desc: "Gurame ungu emas pake mahkota, jalannya pelan kayak raja." },
        { id: 'hiu_martil_kristal', name: "Hiu Martil Kristal", habitat: 'Laut Dalam', rarity: 'Epic', color: '#9333ea', belly: '#f8fafc', fin: '#1e293b', price: 6500, minW: 20.0, maxW: 50.0, desc: "Hiu martil biru kristal, palunya bisa mecahin karang." },
        { id: 'ryujin', name: "Ryujin Koi", habitat: 'Kolam', rarity: 'Legendary', color: '#e11d48', belly: '#f8fafc', fin: '#1e293b', price: 15000, minW: 5.0, maxW: 12.0, desc: "Koi keturunan naga, kumisnya bisa ngerasain getaran air dari jauh." },
        { id: 'shadow', name: "Shadow Fang", habitat: 'Laut Dalam', rarity: 'Legendary', color: '#e11d48', belly: '#f8fafc', fin: '#1e293b', price: 16000, minW: 40.0, maxW: 80.0, desc: "Hiu yang cuma muncul pas malam, matanya merah menyala di kegelapan." },
        { id: 'naga_laut_sakura', name: "Naga Laut Sakura", habitat: 'Kolam', rarity: 'Legendary', color: '#e11d48', belly: '#f8fafc', fin: '#1e293b', price: 14000, minW: 6.0, maxW: 14.0, desc: "Naga laut pink, badannya bunga sakura, kalo dapet ada efek bunga jatoh." },
        { id: 'layaran_kitsune', name: "Layaran Kitsune", habitat: 'Laut Dalam', rarity: 'Legendary', color: '#e11d48', belly: '#f8fafc', fin: '#1e293b', price: 16500, minW: 5.0, maxW: 12.0, desc: "Ikan rubah 9 ekor oranye putih, ekornya bisa ngibas air jadi ombak." },
        { id: 'houou', name: "Houou Fish", habitat: 'Kolam', rarity: 'Secret', color: '#a21caf', belly: '#f8fafc', fin: '#1e293b', price: 20000, minW: 4.0, maxW: 9.0, desc: "Ikan phoenix yang cuma muncul 1% pas event, ekornya api dan gak pernah padam di air." },
        { id: 'dewa_laut', name: "Dewa Laut", habitat: 'Laut Dalam', rarity: 'Secret', color: '#a21caf', belly: '#f8fafc', fin: '#1e293b', price: 19000, minW: 50.0, maxW: 100.0, desc: "Ikan dewa biru emas pake mahkota, cuma muncul pas event badai." },
        { id: 'ikan_void', name: "Ikan Void", habitat: 'Laut Dalam', rarity: 'Secret', color: '#a21caf', belly: '#f8fafc', fin: '#1e293b', price: 20000, minW: 3.0, maxW: 8.0, desc: "Ikan hitam ungu galaksi, badannya ada bintang, kayak bawa alam semesta." },
      ];
      const RARITY_META = {
        Common:   { bg: 'bg-slate-600',   text: 'text-slate-700',   border: 'border-slate-300',   weight: 60 },
        Uncommon: { bg: 'bg-emerald-600', text: 'text-emerald-700', border: 'border-emerald-300', weight: 28 },
        Rare:     { bg: 'bg-sky-600',     text: 'text-sky-700',     border: 'border-sky-300',     weight: 25 },
        Epic:     { bg: 'bg-purple-600',  text: 'text-purple-700',  border: 'border-purple-300',  weight: 10 },
        Mythic:   { bg: 'bg-amber-500',   text: 'text-amber-700',   border: 'border-amber-400',   weight: 3 },
        Legendary:{ bg: 'bg-rose-600',    text: 'text-rose-700',    border: 'border-rose-400',    weight: 1 },
        Secret:   { bg: 'bg-fuchsia-700', text: 'text-fuchsia-700', border: 'border-fuchsia-400', weight: 0.5 }
      };
      const QUEST_CHAIN = [
        { id: 'q_pond',   npcId: 'marina', icon: ICON_QUEST, title: 'Ujian Pemancing Kolam',   desc: 'Tangkap 3 ikan di Kolam Teratai atau Sungai Pulau.', targetHabitat: 'Kolam',      goal: 3, rewardCoins: 180, rewardXp: 45 },
        { id: 'q_beach',  npcId: 'yanto',  icon: ICON_QUEST, title: 'Ekspedisi Pantai Pasir',  desc: 'Tangkap 3 ekor ikan di tepi Pantai Pasir Emas.',   targetHabitat: 'Pantai',     goal: 3, rewardCoins: 280, rewardXp: 70 },
        { id: 'q_deep',   npcId: 'kaito',  icon: ICON_QUEST, title: 'Tantangan Dermaga Laut',  desc: 'Tangkap 2 ekor ikan di ujung Dermaga Laut Dalam.', targetHabitat: 'Laut Dalam', goal: 2, rewardCoins: 450, rewardXp: 110 },
        { id: 'q_master', npcId: 'marina', icon: ICON_QUEST, title: 'Master Pemancing Pulau',  desc: 'Tangkap 5 ekor ikan dari perairan mana saja.',      targetHabitat: 'Any',        goal: 5, rewardCoins: 650, rewardXp: 160 }
      ];
      const ISLAND_NPCS = [
        { id: 'marina', name: 'Marina',       role: 'Pemandu Pulau',       x: LANDMARKS.plaza.x + 62, y: LANDMARKS.plaza.y + 42, char: 'miko', hairColor: '#f472b6', outfit: { primary: '#db2777', secondary: '#ffffff', accent: '#fde047', hat: 'sakura' }, greeting: 'Halo Yae Miko! Jalan ke Kolam Teratai di barat atau Pantai Pasir untuk mulai memancing!' },
        { id: 'yanto',  name: 'Om Yanto',     role: 'Pencari Ikan Aneh',   x: LANDMARKS.cave.x - 62,  y: LANDMARKS.cave.y + 40,  char: 'miko', hairColor: '#e2e8f0', outfit: { primary: '#92400e', secondary: '#fef3c7', accent: '#f59e0b', hat: 'straw' },  greeting: 'Hoho! Di sekitar Goa Batu Utara dan Pantai Pasir sering muncul ikan karang warna-warni!' },
        { id: 'kaito',  name: 'Pak Kaito',    role: 'Pemilik Toko',        x: LANDMARKS.shop.x - 55,  y: LANDMARKS.shop.y + 42,  char: 'miko', hairColor: '#334155', outfit: { primary: '#991b1b', secondary: '#1e293b', accent: '#facc15', hat: 'pirate' }, greeting: 'Selamat datang di Toko Pulau! Jual tangkapanmu dan upgrade joran di sini!' },
        { id: 'cika',   name: 'Cika Sintiya', role: 'Pemancing Senior',    x: LANDMARKS.pond.x + 215, y: LANDMARKS.pond.y - 32,  char: 'yae',  hairColor: '#c084fc', outfit: COSTUME_CATALOG[2], greeting: 'Kolam Teratai ini tenang sekali! Kalau beruntung, kamu bisa menarik Arwana Emas Keramat!' }
      ];
      const AIKO_SHEET_SRC = "assets/aiko_sheet.png";
      const NOI_SHEET_SRC = "assets/noi_sheet.png";
      const FISH_SPRITE_SRC = {"crystal_gurame": "assets/fish_crystal_gurame.png", "nila_pelangi": "assets/fish_nila_pelangi.png", "mujair_batu": "assets/fish_mujair_batu.png", "wader_emas": "assets/fish_wader_emas.png", "lele_jumbo": "assets/fish_lele_jumbo.png", "bandeng_perak": "assets/fish_bandeng_perak.png", "gabus_merah": "assets/fish_gabus_merah.png", "volt": "assets/fish_volt.png", "sora": "assets/fish_sora.png", "kerapu_bulan": "assets/fish_kerapu_bulan.png", "kuda_laut_api": "assets/fish_kuda_laut_api.png", "belut_sakura": "assets/fish_belut_sakura.png", "koi_yin_yang": "assets/fish_koi_yin_yang.png", "cupang_raja": "assets/fish_cupang_raja.png", "salmon_es": "assets/fish_salmon_es.png", "shogun": "assets/fish_shogun.png", "inferno": "assets/fish_inferno.png", "arwana_hitam": "assets/fish_arwana_hitam.png", "pari_hantu": "assets/fish_pari_hantu.png", "gurame_raja": "assets/fish_gurame_raja.png", "hiu_martil_kristal": "assets/fish_hiu_martil_kristal.png", "ryujin": "assets/fish_ryujin.png", "shadow": "assets/fish_shadow.png", "naga_laut_sakura": "assets/fish_naga_laut_sakura.png", "layaran_kitsune": "assets/fish_layaran_kitsune.png", "houou": "assets/fish_houou.png", "dewa_laut": "assets/fish_dewa_laut.png", "ikan_void": "assets/fish_ikan_void.png"};

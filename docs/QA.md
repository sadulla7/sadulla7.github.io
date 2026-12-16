# SK. Atlas · Tekshiruv hisoboti

2026-12-16 · [Tekshirilgan sayt kodi](https://github.com/sadulla7/sadulla7.github.io/commit/951c4c02a4c346e1ecb80ac1d6575a9c1482766e) · [Qabul mezonlari](ACCEPTANCE.json). Keyingi hujjat va ekran sinovlari saytda ishlaydigan kodni o‘zgartirmaydi. Hisobot mahalliy statik versiyaga tegishli.

## Takrorlash

Node.js 20+ va Python 3 bilan bajariladi. Tekshiruvda Node.js 24.24.0 va Chromium 158.0.8127.0 ishlatildi. Birinchi terminalda quyidagi buyruqlar kodni olib, saytni yig‘adi, hisoblash va havolalarni tekshiradi hamda faqat shu kompyuterda ishlaydigan serverni yoqadi.

```sh
git clone --branch feature/world-in-motion --single-branch https://github.com/sadulla7/sadulla7.github.io.git
cd sadulla7.github.io
npm ci
npx playwright install chromium
npm run build
npm test
git diff --exit-code
python3 -m http.server 4173 --bind 127.0.0.1
```

Ikkinchi terminalni shu repo ichida oching. Quyidagi buyruqlar brauzer sinovlari, tezlik o‘lchovi, ekranlar va bog‘liqliklarni tekshiradi. `CHROME_PATH` bilan o‘rnatilgan Chromiumni ko‘rsatish mumkin. `TEST_URL` berilmasa `http://127.0.0.1:4173` ishlatiladi.

```sh
npm run test:browser
npm run test:gates
npm run measure
node tests/captures.cjs
npm audit
```

`test-results/g3/` yangi ekranlarni saqlaydi. Ularni commitga kiritish shart emas. `Atlas-Evidence.zip`da `before/`, `after/` va `logs/` kataloglari mavjud. Raqamli prefiks ekran kengligini CSS pikselida ko‘rsatadi.

## Natijalar

| Sinov | Kuzatilgan natija |
| --- | --- |
| Yig‘ish | 28 EN + 28 UZ sahifa va alohida 404. Yangi vaqtinchalik katalogda qayta yaratilgan HTML bir xil. 3 319 ichki manzil va resurs ishlatilishi tekshirildi. Bu hisobga takrorlangan havolalar ham kiradi. |
| Meta va havolalar | Sarlavha va tavsiflar yagonaligi, h1, til, canonical, uchta hreflang, Open Graph rasmi, JSON-LD, sahifa ichidagi ID va fayllar tekshirildi. GitHub va LinkedIn href qiymatlari egasi bergan manzillarga mos. Tashqi saytlarning javobi kafolatlanmaydi. |
| Kontent | Izolyatsiyalangan nusxada to‘rtinchi loyiha, maqola, sertifikat, surat, PDF manzili va CV tugmasi sinovdan o‘tdi. Qoralama indeksga chiqmaydi. Takroriy nom, tushib qolgan tarjima, mavjud bo‘lmagan loyiha havolasi, noma’lum dalil va manbasiz raqamli natija rad etildi. |
| Moslashuv | 57 × 13 = 741 tekshiruv. Kengliklar 320, 360, 390, 430, 721, 768, 820, 901, 1024, 1280, 1366, 1440 va 1920 px. Matn toshishi yoki yuqori menyu to‘qnashuvi qayd etilmadi. Qo‘shimcha 24 holatga 375×812 va 844×390 ham kiradi. |
| Qulaylik | axe-core 4.14.1 bilan 390 va 1440 px da 114 tekshiruv. Qo‘llangan WCAG 2.0–2.2 A/AA qoidalarida aniqlangan buzilishlar soni 0. 5 sahifada Chromium 2× vizual masshtabi, alohida 640×450 maket sinovi va fokus qaytishi tekshirildi. |
| Interaktivlik | Klaviatura, teginish emulyatsiyasi, qidiruv, bo‘sh javob, filtrlash, kitob, galereya, vaqt chizig‘i, grafiklar, loyihalar va til almashtirish ishladi. Ichki tarmoq va konsol xatolari kuzatilmadi. |
| Zaxira holatlar | JavaScript o‘chirilganda asosiy matn, rasm, mundarija, havolalar va taqqoslashlar ochildi. Canvas ishlamasa statik globus, to‘qqiz manzilli ro‘yxat va profil saqlandi. Jonli hisoblash uchun JavaScript kerak. |
| Maxfiylik va litsenziyalar | 19 rasmning mazmuni, kelib chiqishi va nazorat yig‘indisi ko‘rildi. Sahifalar ochilganda tashqi so‘rovlar qayd etilmadi. Mahalliy shriftlar OFL, xarita Natural Earth. Sinov vositalari Playwright va core Apache-2.0, axe-core MPL-2.0, ixtiyoriy fsevents MIT. npm audit 0 ma’lum zaiflik qaytardi. |
| Oflayn HTML | Tarmoq o‘chirilgan Chromiumda 56 sarlavha va sahifa ochildi. Buyurtma nuqtasi va yo‘lni yopish ham tekshirildi. Oflayn fayl boblarni va model qiymatlarini hash orqali ochadi. 1 050 natijasi til almashganda va fayl qayta ochilganda saqlandi. Tiklashda 650 qaytdi. HTTP versiyasi ulashish uchun qiymatlarni URL parametrlarida saqlaydi. |

## Inson ko‘rib chiqishi va brauzer yo‘li

- Oldingi va yangi ish stoli va telefon ekranlarini solishtirishda ism, shriftlar, globus, xarita chizig‘i va fon saqlangani ko‘rindi. Birinchi ekrandagi **Quick profile** orqali `/profile/` sahifasida ta’lim, ishlar va ikkala professional havolaga o‘tish mumkin. O‘zbekcha yo‘l `/uz/profile/`.
- Menyuni Enter bilan ochish, Tab orqali yurish, Escape bilan yopish, avvalgi fokus, Back va Forward tekshirildi. Klaviaturada globus strelkalar bilan buriladi va Home bilan tiklanadi. Pauza sahifa qayta ochilganda saqlanadi. Tizim harakatni kamaytirsa, chiziq statik holatda turadi. Bu holat ekran nusxalarida ham bor.
- `Atlas-Desktop.mp4` inglizcha 1440×900, `Atlas-Mobile.mp4` o‘zbekcha 390×844 telefon emulyatsiyasi. Yozuvlarda London, chiziqning ombor yo‘liga o‘tishi, loyiha, dalil, menyu, laboratoriya, 5 kundan 9 kunga o‘zgarish va tiklash ko‘rsatilgan. Chromium kadrlarini H.264, 30 fps formatiga o‘tkazishda ayrim tez harakatlarda kadrlar takrorlanishi mumkin. Videolar tezlik o‘lchovi uchun ishlatilmadi.
- Uch yangi model uchun [hisoblash sinovlari](../tests/experiments.mjs) va [brauzer tekshiruvlari](../tests/gates.cjs) bor. Standart ROP 650. Chegaralarda 20, 3 300 va 500. Qiymatlar va diagrammadagi uzunlik ulushlari mos. Noto‘g‘ri kiritma, bo‘sh qiymat, tiklash, URL va til almashtirish tekshirildi.
- Prognozda dastlabki 12 oy tarix, keyingi 6 oy uchun bir qadamli hisob. Ikkala usulda davr bir xil. [10, 12, 14, 16] uchun umumiy ikki oyda avvalgi qiymatning MAE natijasi 2, ikki oylik o‘rtachaning natijasi 3. Kelajak qiymatlari o‘zgarganda oldingi prognoz o‘zgarmadi. Yo‘l modelida A dan C ga 5 km, B–C yopilganda 8 km. E–F yopilganda F ga yo‘l topilmaydi. Barcha misollar o‘quv maqsadida.

## Unumdorlik

Lokal HTTP server, tarmoq va protsessorga sun’iy cheklov berilmagan. Har bir o‘lcham uchun uchta yangi brauzer konteksti, DPR 1. Kichik ekran teginish emulyatsiyasidan foydalandi. Jadval uchala o‘lchovning oralig‘ini beradi. `logs/perf-final*.json`da asl qiymatlar bor.

| O‘lchov | 1440×900 | 390×844 |
| --- | --- | --- |
| LCP | 124–236 ms | 92–104 ms |
| CLS | 0.00267–0.00270 | 0 |
| Birinchi ekrandagi rasm va shriftlar | 420 KiB | 420 KiB |
| Dastlabki barcha media so‘rovlari | 570 KiB | 570 KiB |
| JS, gzip hisobida | 19 KiB | 19 KiB |
| Eng uzun asosiy oqim vazifasi | 147–210 ms | 51–54 ms |
| Slayderdan keyin ikki kadrgacha odatiy vaqt | 33 ms | 33 ms |
| 3.3 s siljitishdagi kadr oralig‘i, p95 | 17 ms | 17 ms |
| 50 ms dan uzun kadr oralig‘i | 0 | 0 |

Birinchi ekran 650 KiB va JS 200 KiB maqsadlariga sig‘di. Rasm va shrift miqdori Resource Timing orqali olingan. Birinchi ekran toifasi globus, relyef, fon teksturasi va shriftlardan hisoblangan. 570 KiB ichiga oldindan yuklangan uchta loyiha rasmi ham kiradi. JS uchun so‘ralgan fayllarning gzip o‘lchami qo‘shildi. Har bir siljitishda 199 ta interval kuzatildi. Dastlabki yuklanishda 210 ms gacha asosiy oqim band bo‘ldi. Keyingi tezlik tekshiruvida oddiy telefon va sekin tarmoqda shu jarayonga alohida e’tibor berish kerak.

Bu sinovlar haqiqiy foydalanuvchilarning p75 yoki INP ko‘rsatkichini bermaydi. Jismoniy Android va iOS qurilmalari, Firefox, WebKit, ekran o‘qish dasturi va yangi jonli Pages versiyasi tekshirilmagan. Rasmiy WCAG sertifikati haqida xulosa chiqarilmagan.

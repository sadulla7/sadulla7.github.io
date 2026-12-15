# Sinov natijalari · 2026-12-15

Tekshiruv mahalliy HTTP serverda, Chromium 158.0.8127.0, Playwright 1.62.1 va axe-core 4.14.1 yordamida bajarildi.

| Tekshiruv | Natija |
| --- | --- |
| Sitemap, SEO va havolalar | 8 ta ochiq URL va 404 sahifa. 299 ta ichki manzil va bo‘lim havolasi tekshirildi |
| O‘lchamlar | 9 sahifa × 13 kenglik. 117 holatda tekshirilgan elementlarda gorizontal sig‘maslik yoki menyu to‘qnashuvi topilmadi |
| Avtomatik accessibility | 390 va 1440 px kenglikda 18 tekshiruv. Tanlangan WCAG A va AA qoidalari bo‘yicha axe xato topmadi |
| Ikki til | Loyiha va bo‘lim manzilini saqlash, bosh sahifaga qaytish, keyingi loyiha |
| Harakat | Sichqoncha bilan aylantirish, klaviatura, Home, tugma orqali aylantirish, London masofasi, rang rejimi, pauza, davom ettirish va reduced motion |
| Mobil boshqaruv | Menyuni bosish, Escape, galereya va ro‘yxat, vaqt chizig‘i. Touch emulyatsiyasida loyiha va grafik tanlandi |
| Tahlillar | Ombor bo‘yicha uch mezon, namunaviy so‘rovni ochish, ijara taxminini o‘zgartirish va MAE va RMSE hisobini grafik nuqtalari bilan tekshirish |
| JavaScript o‘chiq | Mobil navigatsiya, statik globus, loyihani ochish va uchta ombor ko‘rsatkichini o‘qish |
| Kontent | Alohida vaqtinchalik nusxada CV tugmasi, portret, sertifikat, ikki tildagi maqola, to‘rtinchi loyihani ikki tilda yaratish, sahifalarni olib tashlash va bir xil slugni rad etish tekshirildi |
| Konsol va tarmoq | Yakuniy sinovda 0 ta konsol yoki sahifa xatosi, 0 ta xato HTTP javobi, 0 ta tashqi resurs so‘rovi |

Kengliklar 320, 360, 390, 430, 721, 768, 820, 901, 1024, 1280, 1366, 1440 va 1920 px. Skrinshotlarda harf oralig‘i, ekran chetidagi globus va telefon boshqaruvlari ko‘rib chiqildi. Birinchi tekshiruvda loyiha havolasi ko‘rinadigan matndan qisqaroq nom bilan o‘qilishi va sarlavhadagi hisoblagich tashqariga chiqishi aniqlandi. Ikkalasi tuzatilib, sinovlar takrorlandi.

Mobil sinovda London tanlanganda taxminan 5 232 km chiqdi. Ombor grafiki kutish vaqtiga almashtirilganda 93, 63 va 70 soniya ko‘rindi. Ijara misolida 3 495 dollarlik taxmin uchun MAE 152,50 dollar, RMSE 215,67 dollar bo‘ldi. 3 647 dollarga o‘tganda MAE o‘zgarmadi va RMSE kamaydi.

Bosh sahifadagi barcha rasmlarni majburan yuklab, resurslar hajmi ham tekshirildi. Relyef fayli 250 476 bayt. Temiryo‘l va uch loyiha muqovasi `loading="lazy"` bilan berilgan. Oflayn ko‘rish uchun chiqarilgan alohida HTML nusxasi tarmoq o‘chiq holatda ikkala til va oltita loyiha sahifasi bo‘ylab sinovdan o‘tdi.

## Natijalarning chegarasi

- Sinov Chromium emulyatsiyasida o‘tkazildi. Haqiqiy Android, iOS, Firefox, Safari va ekran o‘qigichdagi qo‘lda tekshiruvlar alohida qoladi. Avtomatik tekshiruv to‘liq WCAG sertifikati bermaydi.
- GitHub profiliga tashqi so‘rov HTTP 200 qaytardi. LinkedIn avtomatik so‘rovga HTTP 999 qaytardi. Egasi bergan havola saqlandi. Tashqi profilning mavjudligi va ochiqligini qo‘lda ko‘rish kerak.
- Yangi dizayn uchun production tezligi, indekslanish va Pages deploymenti birlashtirishdan keyin o‘lchanadi.
- AXON 3 ko‘rsatkichlari o‘quv qo‘llanmasidagi 6 robot va 100 sun’iy buyurtmali tajribadan olingan. ML misoli o‘quv natijalarini tasvirlaydi. Ushbu sayt sinovida modellar yangidan o‘qitilmadi.

## Sinovni takrorlash

Birinchi terminalda `README.md`dagi mahalliy serverni ishga tushiring. Ikkinchi terminalda quyidagi buyruqlar saytning ichki tekshiruvlarini bajaradi va brauzer testlari uchun vaqtinchalik vositalarni o‘rnatadi. Bu vositalar sayt ishlashi uchun kerak emas.

```sh
node tests/static.mjs
npm install --no-save --package-lock=false playwright@1.62.1 axe-core@4.14.1
npx playwright install chromium
node tests/browser.cjs
```

Boshqa Chromium o‘rnatilgan bo‘lsa, `CHROME_PATH` orqali uning bajariluvchi faylini tanlash mumkin. Test serveri o‘zgarsa `TEST_URL` qiymatini oxirgi qiya chiziqsiz bering.

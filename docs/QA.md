# Volume III sinovlari · 2026-12-16

Mahalliy serverda Chromium 158.0.8127.0, Playwright 1.62.1 va axe-core 4.14.1 bilan tekshirildi. Natijalar ushbu branchning tayyor HTML fayllariga tegishli.

## Asosiy natija

| Sinov | Natija |
| --- | --- |
| Statik sahifalar | Har tilda 23 ta URL. 46 ta sahifa va alohida 404. 2 518 ta ichki havola, bo‘lim yoki resurs murojaati tekshirildi. Takroriy havolalar ham sanaladi |
| SEO | Sarlavha takrorlanmasligi, bitta h1, kanonik URL, uchta hreflang, Open Graph rasmi va JSON-LD sintaksisi tekshirildi |
| Maket | 47 sahifa × 13 kenglik = 611 holat. Tekshirilgan elementlarda gorizontal sig‘maslik yoki navigatsiya to‘qnashuvi topilmadi |
| Avtomatik qulaylik | 390 va 1440 px da 94 ta axe tekshiruvi. Tanlangan WCAG A va AA qoidalarida buzilish aniqlanmadi |
| Konsol va tarmoq | Yakuniy tekshiruvda 0 ta konsol yoki sahifa xatosi, 0 ta xato HTTP javobi, 0 ta tashqi resurs so‘rovi |
| Globus | Sichqoncha, klaviatura o‘qlari, Home, pauza, qayta ijro, relyef, London masofasi, Escape va reduced motion tekshirildi |
| Navigatsiya | Mobil mundarija, qidirish, Ctrl+K, Escape, til almashtirishda bo‘limni saqlash, arxiv filtri, ikki xil ko‘rinish, kitob va yo‘l bosqichini ochish, rasmni kattalashtirish ishladi |
| Interaktiv modellar | 64 ta nuqta to‘plami, 63 ta zaxira ssenariysi, talab siljishining 51 ta qiymati tekshirildi. Ichki tartib va qisqa yo‘l, zaxira balansi va muvozanat tekshiruvlari o‘tdi |
| Loyiha tahlili | AXON 3 jadvali, AELDIS misollari hamda ijara narxini o‘zgartirganda MAE va RMSE qiymatlari va SVG nuqtalari tekshirildi |
| JavaScript o‘chiq | Mobil mundarija alohida sahifa orqali ochildi. Globus rasmi va ombor bo‘yicha uchala jadval ko‘rindi. Hisoblash uchun JavaScript kerak |
| Kontent | Vaqtinchalik nusxada CV va portret, sertifikat, yangi loyiha, maqola, qoralama, takroriy ID, e’lonni olib tashlash, PDF uchun ko‘rish va yuklash havolalari tekshirildi. PDF uchun sinov fayli faqat HTML bog‘lanishini tekshiradi |

13 ta kenglik pikselda 320, 360, 390, 430, 721, 768, 820, 901, 1024, 1280, 1366, 1440 va 1920. `tests/browser.cjs` dagi asosiy sinov sahifalar ro‘yxatini `sitemap.xml` dan oladi.

## Shu nashr uchun qo‘shimcha tekshiruvlar

- 320, 390, 768 va 1440 pikselda 9 tadan ochiq yoki o‘zgartirilgan holat tekshirildi. Mundarija, zaxira va bozor modeli, arxiv galereyasi, kattalashtirilgan rasm, xaritadagi ikki fan, kitob va foiz hisobida jami 36 ta qo‘shimcha tekshiruv xatosiz o‘tdi.
- 390 px sensorli ekran emulyatsiyasida mundarija orqali laboratoriyaga o‘tildi. Qisqa yo‘l tanlandi va zaxira modeliga o‘tildi.
- Inglizcha rezyume Chromium bosma ko‘rinishida bir A4 sahifaga sig‘di. Tayyor shaxsiy CV fayli yuklanmadi.
- Mustaqil HTML ko‘rib chiqish nusxasining 46 yo‘nalishi tarmoq o‘chirilgan holda ochildi. Globus, tahlillar, til almashtirish va bozor modeli tekshirildi. Tashqi manbalar va profil havolalariga internet kerak.

## Takrorlash

Node.js 20 yoki yangi versiyasida asosiy tekshiruv tashqi paketlarsiz ishlaydi. Birinchi terminalda yig‘ib, havolalarni tekshiring va serverni ochiq qoldiring.

```sh
node build.mjs
node tests/static.mjs
python3 -m http.server 4173 --bind 127.0.0.1
```

Ikkinchi terminalda shu papkadan brauzer paketlarini o‘rnating va sinovni ishga tushiring. `CHROME_PATH` orqali mavjud Chromium faylini ko‘rsatish ham mumkin.

```sh
npm install --no-save --package-lock=false playwright@1.62.1 axe-core@4.14.1
npx playwright install chromium
node tests/browser.cjs
```

Avtomatik tekshiruvlar barcha foydalanish holatlarini qamramaydi. Haqiqiy Android va iOS qurilmalari, Safari, Firefox va ekran o‘quvchi bilan alohida sinov o‘tkazilmadi. GitHub va LinkedIn ichidagi hisoblar sinov doirasiga kirmaydi. Jonli Pages manzili eski versiyada qolgan.

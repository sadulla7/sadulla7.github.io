# Portfolioni yangilash

Saytning asosiy matnlari `content/` papkasida. GitHub Pages uchun HTML fayllar shu matnlardan hosil qilinadi. Ommaviy repoga joylangan fayl, hatto sayt menyusida ko‘rinmasa ham, boshqalarga ochiq.

## Har bir o‘zgarishdan keyin

Quyidagi uch buyruq saytni qayta yaratadi, ichki havolalarni tekshiradi va qaysi fayllar o‘zgarganini ko‘rsatadi. Ishchi branchda bajaring.

```sh
node build.mjs
node tests/static.mjs
git status --short
```

`index.html` yoki `projects/` ichidagi sahifalarni bevosita tahrirlasangiz, qayta yig‘ishda bu o‘zgarishlar yo‘qoladi. Yangilangan manbalar, media, HTML va `sitemap.xml`ni birga ko‘rib chiqib, bitta commitga kiriting.

## Yangi loyiha

1. Muqovani `assets/images/` ichiga qo‘ying. Kichik lotin harflari va chiziqcha ishlating. Masalan, `route-study.webp`. Kengligi 1280–1600 piksel, markazida asosiy obyekt bo‘lgan rasm qulay.
2. `content/projects.json` massivida bitta obyektni nusxalang. Takrorlanmaydigan `id` yozing. `image` qiymati `assets/images/route-study.webp` kabi bo‘ladi. `comparison`, `prices` va ikkala tildagi `example` maxsus mashqlar uchun. Mos kelmasa, yangi obyektdan ularni olib tashlang.
3. `en` va `uz` obyektlarini alohida to‘ldiring. Sarlavha, loyiha turi, hissa, qisqa tavsif va rasm izohi mos ravishda `title`, `tag`, `credit`, `summary`, `alt` orqali boshqariladi. Qisqa tavsif sahifadagi umumiy ma’lumot va qidiruv tavsifiga aylanadi.
4. Tahlil uchun `problem`, `objective`, `research`, `approach`, `architecture`, `design`, `implementation`, `results`, `lessons`, `future` maydonlarini yozing. Natija o‘lchanmagan bo‘lsa, sinovning amaldagi chegarasini tushuntiring. AI yordami va jamoangiz hissasini ko‘rsating.
5. Birinchi element katta muqovada chiqadi. Tartibni massiv ichida o‘zgartiring. Sayt ikkala tilda sahifa yaratadi va keyingi loyihaga havolani o‘zi bog‘laydi. Chop etilgan `id`ni keyinroq o‘zgartirish eski havolani buzadi.

`content/site.json` ichidagi `feature` «Men haqimda» bo‘limida natijalarga havola beradi. Mavjud loyiha identifikatoridan foydalaning yoki qiymatni bo‘sh qoldiring.

## Shaxsiy ma’lumotlar va ta’lim

| Maydon | Vazifasi |
| --- | --- |
| `name`, `intro`, `about` | Ism, kirish va batafsil matn. Birinchi xatboshi kattaroq chiqadi |
| `skills[0]`, `skills[1]` | Amalda qo‘llangan va hozir o‘rganilayotgan ko‘nikmalar |
| `education` | Ta’lim muassasasi yoki kurs. Mavjud obyektni nusxalang, yilni qo‘shtirnoqda yozing |
| `journey` | Loyihalar va rivojlanish bosqichlari. Ixtiyoriy `link` havolasi |
| `profiles` | Ochiq GitHub va LinkedIn URL manzillari |
| `nav` | Bo‘limlar tartibi. Qo‘shimcha tayyor manzillar `skills` va `education` |
| `portrait` | Ochiq surat yo‘li, masalan `assets/images/portrait.webp` |
| `resume` | CV uchun masalan `assets/cv.pdf`. PDFni avval shu joyga saqlang |

Suratning joylashuv metama’lumotlarini olib tashlang. CV va sertifikatda uy manzili, yopiq bog‘lanish ma’lumoti, imzo yoki shaxsiy identifikator qolmaganini tekshiring. Bo‘sh satr surat yoki CV tugmasini yashiradi.

## Sertifikat va maqola

`certificates` massiviga quyidagi tuzilmani faqat asosiy ma’lumotlarni haqiqiy qiymatlarga almashtirgach kiriting. `url` ommaviy tekshirish sahifasiga yoki `/assets/` bilan boshlanadigan faylga olib boradi.

```json
{
  "date": "YYYY-MM",
  "title": { "en": "Official credential title", "uz": "Sertifikat nomi" },
  "url": "/assets/certificate.pdf"
}
```

`journal` ham massiv. Har bir maqola uchun quyidagi tuzilma ishlatiladi. `body` ichida har bir satr bitta xatboshi. Muqova kerak bo‘lsa `image` va ikki tildagi `alt` maydonlarini qo‘shing.

```json
{
  "id": "article-slug",
  "date": "YYYY-MM-DD",
  "title": { "en": "Article title", "uz": "Maqola nomi" },
  "body": { "en": ["First paragraph"], "uz": ["Birinchi xatboshi"] }
}
```

Bo‘sh massivlar menyu va sahifada joy egallamaydi. Maqola `/journal/article-slug/` va `/uz/journal/article-slug/` manzillarida ochiladi. Maqola yoki loyihani olib tashlaganda qayta yig‘ish eski sayt xaritasida ko‘rsatilgan tegishli HTML faylni o‘chiradi. Media fayllari alohida qoladi.

## Tarjima

Tugmalar, bo‘lim sarlavhalari va boshqaruv matnlari `content/ui.json`da. Inglizcha va o‘zbekcha obyektlarda bir xil kalitlar ishlating. Oddiy kontentga HTML kiritmang. Matn ichidagi qo‘shtirnoqni JSON talabiga ko‘ra ekranlang. Har ikki tilni tor ekranda ochib tekshiring.

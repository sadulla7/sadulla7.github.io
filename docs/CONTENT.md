# SK. Atlas III ni mustaqil yangilash

Saytdagi ma’lumotlar `content/` ichida. Inglizcha versiya `/`, o‘zbekchasi `/uz/` dan boshlanadi. Matnlar juft yoziladi. Masalan, `{"en":"Reading","uz":"Mutolaa"}`. Qo‘shtirnoqlarni saqlang va oxirgi elementdan so‘ng vergul qo‘ymang.

**Maxfiylik.** `"status": "draft"` bo‘lgan yozuvni generator HTML fayllariga qo‘shmaydi. Ochiq GitHub repozitoriysida JSON, fayllar va eski commitlarni hamma ko‘rishi mumkin. Hujjat raqami, yopiq loyiha kodi, maxfiy havola, shaxsiy jadval, kontakt yoki tekshirilmagan sertifikat faylini bu repoga joylamang. Bunday qoralamalarni kompyuteringizdagi alohida joyda saqlang. Rasmlardan EXIF va boshqa identifikatorlarni olib tashlang.

## Eng qisqa yo‘l

1. Alohida branchda kerakli JSON faylni oching. O‘xshash yozuvdan nusxa oling va `status` maydoniga `draft` yozing. Yangi `id` uchun kichik lotin harflari, raqamlar va chiziqcha ishlating. E’lon qilingan `id`ni saqlang, eski havolalar shu nomga bog‘langan.
2. Matnni ikki tilda tayyorlang. `target` masalan `lab#stock`, `projects/aeldis` yoki `journal/two-errors` bo‘lishi mumkin. Til va oxirgi qiya chiziq avtomatik qo‘shiladi. Tashqi havolaga to‘liq HTTPS manzil bering.
3. Materialni tekshirgach mahalliy nusxada `status`ni `published`ga almashtiring. Bu qiymat sahifa yaratish uchun ishlatiladi. GitHub Pages alohida tasdiqdan keyin yangilanadi.
4. Quyidagi buyruqlar repo ildizida sahifalarni tayyorlaydi, ichki havolalarni tekshiradi va natijani brauzerda ko‘rish uchun serverni ishga tushiradi. Node.js 20 yoki yangirog‘i va Python 3 yetarli.

```sh
node build.mjs
node tests/static.mjs
git status --short
python3 -m http.server 4173 --bind 127.0.0.1
```

Windows’da Python launcher bo‘lsa, oxirgi buyruqda `python3` o‘rniga `py` ishlating. [Saytni oching](http://127.0.0.1:4173/). Serverni Ctrl+C bilan to‘xtating. Kontent o‘zgarganda birinchi ikki buyruqni takrorlab, sahifani yangilang. O‘zgargan JSON, media, hosil bo‘lgan HTML va sitemapni birga commit qiling. HTMLni qo‘lda tahrirlasangiz, keyingi yig‘ish uni qayta yozadi.

## Qaysi faylni ochish kerak?

| Vazifa | `content/` ichidagi fayl va maydon |
| --- | --- |
| Ism, kirish, GitHub, LinkedIn | `site.json` ichida `name`, `intro`, `profiles` |
| Men haqimda, hozir, kelajak | `goals.json` ichida `story`, `now`, `horizons`. Hozirgi holatni yangilaganda `site.json → updated` sanasini ham o‘zgartiring |
| Ta’lim | `site.json → education`. `year` satr ko‘rinishida, `title` va `body` ikki tilda, `subjects.en` va `subjects.uz` ro‘yxat |
| Yo‘l tarixi | `site.json → journey`. `year`, `kind`, `title`, `body`, ixtiyoriy `project`. Ta’lim yozuvlari ham shu sahifaga yil tartibida tushadi |
| Ko‘nikma | `site.json → skills`. `label` va alohida `en`, `uz` ro‘yxatlar. O‘rganilayotgan mavzularni amaliy tajribadan ajrating |
| Sarlavha, mundarija va bog‘lanishlar | `chapters.json` ichidagi `title`, `deck`, `group` va `more`. `site.json → nav` yuqori navigatsiya uchun. Yangi shakldagi bobga `src/chapters.mjs` da shablon ham yoziladi |
| Qiziqish | `interests.json`. `visual` uchun `wave`, `arch`, `chess`, `circuit` yoki WebP rasm nomini kengaytmasiz bering |
| Fanlar | `knowledge.json`. `title` qisqa nom, `full` to‘liq nom, `question` savol, `links` bog‘liq fanlarning ID ro‘yxati. Aloqani bir marta kiriting. Xarita ikki yo‘nalishda ko‘rsatadi |
| Interfeys va toifalar | `ui.json` va `topics.json`. Shablon ichidagi qisqa UI iboralari `l(inglizcha, o‘zbekcha)` yordamida berilgan |

Bo‘limdagi son yoki matn to‘plamga bog‘liq bo‘lsa, masalan kitoblar soni o‘zgarsa, `chapters.json`dagi kirish matnini ham yangilang. Bog‘langan yozuvni olib tashlashda unga keladigan `target`, `project`, `evidence` va `more` havolalarini ko‘rib chiqing. Avvalgi sitemapdagi bekor qilingan sahifa HTMLi yig‘ishda o‘chadi.

## Yangi loyiha

`projects.json`dagi bir obyektni nusxalab, `id`, `status` va `image` maydonlarini yozing. `image` masalan `assets/images/route-study.webp`. Birinchi sahifa, tanlangan ishlar, arxiv, mundarija, rezyume va alohida sahifalar avtomatik yangilanadi.

- `en` va `uz` ichida `title`, `tag`, `role`, `credit`, `alt`, `summary` matnlarini yozing. `synopsis` qisqa sharh uchun. `credit` orqali AI yoki jamoa ko‘magini ayting.
- Loyiha tahlilida `problem`, `objective`, `research`, `approach`, `architecture`, `design`, `implementation`, `results`, `limits`, `lessons` va `future` maydonlari zarur. Tasdiqlanmagan raqam o‘rniga nimani tekshirganingiz va nima noma’lum qolganini yozing.
- `evidence` maydoni `gallery.json`dagi tasdiqlangan skrinshot IDsi. `related` boshqa bob IDsi. Mos kelmasa, ikkalasini ham olib tashlang.
- `drawing` uchun `aisle` yoki `interfaces` tayyor. Chizma ishlatilsa har ikki tilda `caption` yozing. `comparison` ombordagi uch mezon, `prices` ijara narxlari juftligi, `example` va `action` amaliy qism uchun. Yangi loyihaga tegishli bo‘lmagan maxsus maydonlarni nusxadan o‘chiring.

## Arxiv, galereya va fayllar

Kichik mashq yoki taqdimot uchun `archive.json`ga `id`, `status`, `category`, `title` va `description` qo‘shing. `academic: true` yozuvi ilmiy arxivga ham tushadi. `target` tegishli izohga olib boradi. Ko‘rish uchun `pdf`, asl yuklama uchun `file` qiymatini masalan `assets/files/lecture.pdf` qilib belgilang. Faqat `pdf` berilsa, o‘sha PDFni yuklab olish mumkin. Hujjatni ko‘ra olmaydigan brauzerda alohida havola bor. Biriktirilgan rasmlar uchun `gallery` qiymati galereya IDlari ro‘yxatidir.

`gallery.json` ichida `type` uchun `screen`, `study`, `art` yoki `photo` tanlang. `image` fayl yo‘li, `title` qisqa muqobil matn, `description` esa rasm manbasi va mazmuni. Sahifada tasdiqlangan faylning faqat ommaga mos qismini ko‘rsating. Muqova uchun 1280–1600 piksel kenglikdagi WebP ma’qul. Portret ixtiyoriy. `site.json → portrait` bo‘sh bo‘lsa, temiryo‘l tasviri ishlatiladi.

## Jurnal

`journal.json` ichida `id`, `status`, `category`, ikki tildagi `title`, `date` (YYYY-MM-DD), `body.en` va `body.uz` massivlarini kiriting. `assisted: true` AI yordamidagi o‘quv qaydiga belgi chiqaradi. Rasm bo‘lsa `image`, ikki tildagi `alt` va `caption` ham kerak. O‘qish vaqti daqiqasiga 190 so‘zdan hisoblanadi.

`layout` massivida har ikkala tildagi bir xil tartibda keladigan satrlar turi ko‘rsatiladi. `h` kichik sarlavha, `p` xatboshi, `formula` Unicode formula, `cite` iqtibos, `image` esa galereyadagi chizma IDsi. Oddiy matn uchun `layout` shart emas. `references` har biri manba nomi va manzildan tuzilgan juftliklar ro‘yxati. Texnik chizma uchun `drawing` bilan `diagramCaption`, foiz tajribasi uchun `widget: "base"` ishlatiladi. Formulalar oddiy matn va matematik belgilarda yoziladi.

## Mutolaa

Quyidagi namuna `books.json`dagi haqiqiy yozuvning tahrirlanadigan shakli. Bir kitobni ikki marta qo‘shmang. Yangi kitobga boshqa `id` bering. Muqova avtomatik chiziladi.

```json
{
  "id": "book-1",
  "status": "published",
  "title": {"en": "Deep Work", "uz": "Deep Work"},
  "author": "Cal Newport",
  "topic": {"en": "Attention", "uz": "Diqqat"},
  "question": {"en": "What needs uninterrupted attention?", "uz": "Qaysi ish uzluksiz diqqat talab qiladi?"},
  "reading": null,
  "ideas": [],
  "reflection": {"en": "", "uz": ""}
}
```

O‘qish holati ma’lum bo‘lsa `reading`ga ikki tilli matn yozing. `ideas` ikki tilli obyektlar ro‘yxati, `reflection` esa shaxsiy xulosa. Ular bo‘sh bo‘lsa, o‘qib tugatganlik haqidagi yozuv chiqmaydi.

## Tajribalar, CV va sertifikat

- `experiments.json`da `model` uchun `picking`, `stock` yoki `market`dan foydalaning. `title`, `intro`, `method` va `target`ni o‘zgartirish mumkin. Har bir matematik model bitta boshqaruv to‘plamiga ega. Yangi modelga `assets/models.js`da hisob, `src/laboratory.mjs`da boshqaruv va `assets/bench.js`da tasvirlash funksiyasini qo‘shing. `build.mjs`dagi model tekshiruvi va `tests/static.mjs`dagi hisob sinovlarini ham yangilang.
- `site.json → resume` bo‘sh bo‘lsa chop etish ishlaydi. Ommaga mo‘ljallangan PDFni qo‘shgach `assets/files/resume.pdf` kabi yo‘l yozing. Fayl yuklash tugmasi o‘zi chiqadi.
- `site.json → certificates` ichida `title` ikki tilda, `date` satr, `url` esa ochiq HTTPS manzil yoki `/assets/files/...` shaklida beriladi. Tasdiqdan keyin `status`ni `published`ga o‘zgartiring. Birinchi tasdiqlangan yozuv bilan sertifikatlar sahifasi, mundarija va rezyume havolalari paydo bo‘ladi.

Saytda server yoki kirish paneli yo‘q. Tahrir repo fayllarida bajariladi. Joylashtirishdan avval [sinovlar](QA.md) va [chiqarish yo‘riqnomasi](DEPLOYMENT.md)ni tekshiring.

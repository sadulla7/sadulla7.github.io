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
npm test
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
| Yo‘l tarixi | `site.json → journey`. `year`, `kind`, `title`, `body`, ixtiyoriy `project`. Ta’lim yozuvlari ham shu sahifaga tushadi. Tasdiqlanmagan yilni bo‘sh satr shaklida saqlang |
| Ko‘nikma | `site.json → skills`. `label` va alohida `en`, `uz` ro‘yxatlar. O‘rganilayotgan mavzularni amaliy tajribadan ajrating |
| Sarlavha, mundarija va bog‘lanishlar | `chapters.json` ichidagi `title`, `deck`, `group` va `more`. `site.json → nav` yuqori navigatsiya uchun. Yangi shakldagi bobga `src/chapters.mjs` da shablon ham yoziladi |
| Qiziqish | `interests.json`. `visual` uchun `wave`, `arch`, `chess`, `circuit` yoki WebP rasm nomini kengaytmasiz bering |
| Fanlar | `knowledge.json`. `title` qisqa nom, `full` to‘liq nom, `question` savol, `links` bog‘liq fanlarning ID ro‘yxati. Aloqani bir marta kiriting. Xarita ikki yo‘nalishda ko‘rsatadi |
| Interfeys va toifalar | `ui.json` va `topics.json`. Shablon ichidagi qisqa UI iboralari `l(inglizcha, o‘zbekcha)` yordamida berilgan |

Bo‘limdagi son yoki matn to‘plamga bog‘liq bo‘lsa, masalan kitoblar soni o‘zgarsa, `chapters.json`dagi kirish matnini ham yangilang. Bog‘langan yozuvni olib tashlashda unga keladigan `target`, `project`, `evidence` va `more` havolalarini ko‘rib chiqing. Avvalgi sitemapdagi bekor qilingan sahifa HTMLi yig‘ishda o‘chadi.

## Yangi loyiha

`projects.json`dagi bir obyektni nusxalab, `id`, `status` va `image` maydonlarini yozing. `image` masalan `assets/images/route-study.webp`. Bosh sahifaga birinchi uchta ochiq loyiha chiqadi. Barcha ochiq loyihalar ishlar ro‘yxati, arxiv, ko‘rsatkich va alohida sahifalarda ko‘rinadi.

- `en` va `uz` ichida `title`, `tag`, `role`, `credit`, `alt`, `summary` matnlarini yozing. `synopsis` qisqa sharh uchun. `credit` orqali AI yoki jamoa ko‘magini ayting.
- Loyiha tahlilida `problem`, `objective`, `research`, `approach`, `architecture`, `design`, `implementation`, `results`, `limits`, `lessons` va `future` maydonlari zarur. Tasdiqlanmagan raqam o‘rniga nimani tekshirganingiz va nima noma’lum qolganini yozing.
- `evidence` maydoni `gallery.json`dagi tasdiqlangan skrinshot IDsi. `related` boshqa bob IDsi. Mos kelmasa, ikkalasini ham olib tashlang.
- `drawing` uchun `aisle` yoki `interfaces` tayyor. Chizma ishlatilsa har ikki tilda `caption` yozing. `comparison` ombordagi uch mezon, `prices` ijara narxlari juftligi, `example` va `action` amaliy qism uchun. Yangi loyihaga tegishli bo‘lmagan maxsus maydonlarni nusxadan o‘chiring.

### Bitta loyihani qo‘shib ko‘rish

1. Alohida mahalliy nusxada `projects.json` faylidagi birinchi obyektni ro‘yxat oxiriga ko‘chiring. `id`ni `route-study`, `status`ni `draft` qiling. Yangi loyiha uchun `category`ni `topics.json`dan tanlang. Misol uchun `logistics` mos keladi. `assistance` sifatida haqiqiy holatga qarab `ai-assisted`, `independent` yoki `team`ni kiriting. `source.en` va `source.uz`ga tekshirib bo‘ladigan manba va cheklovni yozing.
2. Asl loyihadan qolgan `comparison`, `prices`, `drawing`, `evidence`, `related` va `demo`ni olib tashlang. Ikkala tildagi `action`, `example`, `caption` va `synopsis` ham ixtiyoriy. Yuqoridagi majburiy matnlarni yangi ishga moslab yozing. Natija bo‘lmasa, baholash hali o‘tkazilmaganini ayting. Mavjud tajribaga olib borish uchun `demo`ga `lab/routes` kiritish mumkin.
3. Muqova va manba yozuvini quyidagi tartibda kiriting. Faqat mahalliy ko‘rish uchun nusxada `status`ni `published`ga o‘tkazing. `node build.mjs` va `npm test`dan keyin serverni ishga tushiring. `/work/`, `/projects/route-study/` va `/uz/projects/route-study/`ni oching. To‘rtinchi ish bosh sahifada ko‘rinmaydi. Uni ko‘rsatmoqchi bo‘lsangiz, ro‘yxatda yuqoriga ko‘taring.
4. Haqiqiy materialni tasdiqlamaguncha sinov nusxasini repoga yubormang. `tests/static.mjs` vaqtinchalik nusxada to‘rtinchi loyiha qo‘shish va qayta olib tashlashni avtomatik tekshiradi.

### Fayl manbasi va raqamli natijalar

`content/media-manifest.json`da har bir rasm uchun `path`, `width`, `height`, `kind`, `source`, `rights`, `approval`, ikki tilda `alt` va `caption` hamda `sha256` yoziladi. `sha256sum assets/images/route-study.webp` buyrug‘i birinchi ustunda fayl kodini beradi. Kichik variant kerak bo‘lsa, kengligi 820 piksel bo‘lgan `route-study-820.webp` uchun ham yozuv yarating. Generator mos variantni avtomatik tanlaydi.

`owner-review` va `atlas-preview` ko‘rib chiqish uchun ishlatiladi. Ommaviy nashrdan oldin ruxsatni qayd eting va tasdiqlangan faylni `owner-approved` deb belgilang. Ochiq mulkdagi manba uchun `public-domain` mavjud. Muqova va haqiqiy skrinshotni tavsifda aniq ajrating. EXIF, oynaning shaxsiy qismlari va ichki manzillar qolmasin.

`results` ichida raqam, `prices` yoki `comparison` bo‘lsa, `content/evidence.json`da loyiha IDsi ostida `kind`, `source` va `digest` bo‘lishi kerak. Avval hisob va manbani tekshiring. Keyin quyidagi buyruqdan olingan qiymatni `digest`ga yozing. Buyruqdagi `route-study` o‘rniga loyihangiz IDsini ishlating.

```sh
node --input-type=module -e "import {digest} from './src/checks.mjs'; import {readFileSync} from 'node:fs'; console.log(digest(JSON.parse(readFileSync('content/projects.json')).find(p=>p.id==='route-study')))"
```

Bu tekshiruv natija keyinchalik o‘zgarganini aniqlaydi. Raqamning to‘g‘riligini loyiha egasi manba bilan tekshiradi.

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

- `studies.json`da `reorder`, `forecast` va `routes` uchun `title`, `deck` va `method` ikki tilda yoziladi. Qiymat chegaralari, yo‘llar va formulalar `assets/models.js`da. Yangi model uchun `src/studies.mjs`, `assets/instruments.js`, `tests/experiments.mjs` va `tests/gates.cjs`ni ham yangilang. O‘zgarishdan keyin ikkala tilda grafik, hisob, URL va qaytarish tugmasini tekshiring.
- `experiments.json`da `model` uchun `picking`, `stock` yoki `market`dan foydalaning. `title`, `intro`, `method` va `target`ni o‘zgartirish mumkin. Har bir matematik model bitta boshqaruv to‘plamiga ega. Yangi modelga `assets/models.js`da hisob, `src/laboratory.mjs`da boshqaruv va `assets/bench.js`da tasvirlash funksiyasini qo‘shing. `build.mjs`dagi model tekshiruvi va `tests/static.mjs`dagi hisob sinovlarini ham yangilang.
- `site.json → resume` bo‘sh bo‘lsa chop etish ishlaydi. Ommaga mo‘ljallangan PDFni qo‘shgach `assets/files/resume.pdf` kabi yo‘l yozing. Fayl yuklash tugmasi o‘zi chiqadi.
- `site.json → certificates` ichida `title` ikki tilda, `date` satr, `url` esa ochiq HTTPS manzil yoki `/assets/files/...` shaklida beriladi. Tasdiqdan keyin `status`ni `published`ga o‘zgartiring. Birinchi tasdiqlangan yozuv bilan sertifikatlar sahifasi, mundarija va rezyume havolalari paydo bo‘ladi.

Saytda server yoki kirish paneli yo‘q. Tahrir repo fayllarida bajariladi. Joylashtirishdan avval [sinovlar](QA.md) va [chiqarish yo‘riqnomasi](DEPLOYMENT.md)ni tekshiring.

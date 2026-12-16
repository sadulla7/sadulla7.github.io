# SK. Atlas · GitHub Pages

## Qaysi versiya qayerda

| Holat | Manzil | Vazifasi |
| --- | --- | --- |
| Amaldagi sayt | [main · 312c6bc](https://github.com/sadulla7/sadulla7.github.io/commit/312c6bc9fe35e7340666a9cfb6f3f506c4588cd0) | [So‘nggi tekshirilgan joylash](https://github.com/sadulla7/sadulla7.github.io/actions/runs/49503494058) |
| Asl sayt zaxirasi | [backup/portfolio-2026-12-15](https://github.com/sadulla7/sadulla7.github.io/tree/backup/portfolio-2026-12-15) | Nashrdan oldingi holat |
| Avvalgi Atlas | [design/atlas-volume-iii](https://github.com/sadulla7/sadulla7.github.io/tree/design/atlas-volume-iii) | [995bf95 zaxirasi](https://github.com/sadulla7/sadulla7.github.io/tree/backup/atlas-iii-995bf95) |
| Ko‘rib chiqish uchun | [feature/world-in-motion](https://github.com/sadulla7/sadulla7.github.io/tree/feature/world-in-motion) | [Atlas III bilan farq](https://github.com/sadulla7/sadulla7.github.io/compare/design/atlas-volume-iii...feature/world-in-motion) va [main bilan to‘liq farq](https://github.com/sadulla7/sadulla7.github.io/compare/main...feature/world-in-motion) |

## G4 · Tasdiqdan oldin

GitHub branchidagi kod ochiq ko‘rinadi. Pages sayti oldingi manbadan ishlashda davom etadi. Maxfiy fayllarni repozitoriyga hatto qoralama sifatida ham qo‘shmang.

1. [Mahalliy sinov](QA.md) orqali aynan ko‘rib chiqilayotgan commitni oching. Oflayn HTMLni repoga nusxalamang. GitHub Pages uchun fayllar kataloglar bo‘yicha allaqachon yig‘ilgan.
2. [Qabul jadvali](ACCEPTANCE.json) va [nashr qaydlari](RELEASE.md)ni oching. Ikkala tildagi profil, ta’lim, loyiha hissasi va natijalari, maqolalar, hozirgi mashg‘ulotlar, kitoblar va tasvirlarning ruxsatini egasi bilan tekshiring. Ruxsat berilmagan materiallarni, nusxalarini va havolalarini olib tashlang. Nusxalarni yashirish maxfiy faylni Git tarixidan olib tashlamaydi.
3. Tasdiqlangan rasmlarning holatini `content/media-manifest.json`da yangilang. Tasdiq doirasini va sanasini qayd qiling. O‘zgarishdan so‘ng yig‘ish, havola, qurilma, qulaylik va hisoblash sinovlarini takrorlang. Har bir P0 mezonining dalilini tekshiring. Egasi aynan qaysi versiyaga rozilik berganini belgilang.
4. `main` o‘zgargan bo‘lsa, avval yangi holatni saqlang. Farqni tekshirib, ziddiyatlarni alohida branchda hal qiling. Tarkib yoki ko‘rinish o‘zgarsa, yangi ko‘rinishni egasiga bering.

## G5 · Faqat aniq ruxsatdan so‘ng

1. P0 bo‘yicha ochiq band qolmagach va egasi birlashtirish hamda nashrga rozilik bergach, GitHub orqali `feature/world-in-motion`dan `main`ga pull request yarating. Taqqoslashda oldingi Atlas ishlarini ham tekshiring. Tekshirilgan o‘zgarishlarni odatiy tartibda birlashtiring.
2. Settings → Pages bo‘limida amaldagi manbani tekshiring. Ushbu tuzilma `main` va `/(root)` uchun tayyorlangan. `.nojekyll` va tayyor HTML birga saqlanadi. Manba yoki workflow boshqacha bo‘lsa, avtomatik almashtirmang. Amaldagi jarayon yangi HTMLni domen ildizidan berishini tekshiring.
3. [Actions](https://github.com/sadulla7/sadulla7.github.io/actions) ichida birlashtirilgan commitning Pages vazifasini kuzating. Yangi build muvaffaqiyatli chiqqach, toza brauzerda [bosh sahifa](https://sadulla7.github.io/), `/uz/`, `/profile/`, `/projects/warehouse-digital-twin/`, `/uz/knowledge/`, `/lab/reorder/`, `/lab/forecast/`, `/lab/routes/`, `/contact/` va `/sitemap.xml`ni bevosita oching. Noto‘g‘ri URL haqiqiy HTTP 404 bilan maxsus sahifani qaytarishini tekshiring.
4. Til almashtirish, klaviatura, harakatni to‘xtatish, hisobni qayta tiklash, rasm va shriftlar yuklanishini tekshiring. Yakuniy SHA, joylash jarayoni manzili, sana va natijalarni hisobotga yozing.

## Muammo chiqsa

Birlashtirilgan pull request uchun **Revert** orqali qaytaruvchi taklif yarating. Natijasini nashr oldidagi commit va zaxira branch bilan solishtiring. Boshqa o‘zgarishlarni saqlang. Qaytarishni tekshiruvdan o‘tkazib birlashtiring, Pages yakunlanishini kuting va qayta ochib tekshiring. Tarixni majburan qayta yozmang. `backup/atlas-iii-995bf95` dizayn nusxasi, saytni avvalgi jonli ko‘rinishga qaytarish uchun tayanch esa `backup/portfolio-2026-12-15`.

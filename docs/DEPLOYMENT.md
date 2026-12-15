# GitHub Pages orqali chiqarish

## Joriy holat

- Repozitoriy [sadulla7/sadulla7.github.io](https://github.com/sadulla7/sadulla7.github.io).
- Dastlabki `main` commiti `312c6bc9fe35e7340666a9cfb6f3f506c4588cd0`. [Avvalgi Pages jarayoni](https://github.com/sadulla7/sadulla7.github.io/actions/runs/49503494058) muvaffaqiyatli tugagan.
- [Zaxira branch](https://github.com/sadulla7/sadulla7.github.io/tree/backup/portfolio-2026-12-15) avvalgi saytni saqlaydi.
- [Birinchi dizayn](https://github.com/sadulla7/sadulla7.github.io/tree/design/sadulla-in-transit) alohida saqlangan. [Ikki dizayn orasidagi farqlar](https://github.com/sadulla7/sadulla7.github.io/compare/design/sadulla-in-transit...design/transit-atlas) orqali yangi talqinni tekshiring.
- [Ishchi branch](https://github.com/sadulla7/sadulla7.github.io/tree/design/transit-atlas) yangi saytni ko‘rib chiqish uchun.

## Ko‘rib chiqish

[Farqlarni oching](https://github.com/sadulla7/sadulla7.github.io/compare/main...design/transit-atlas). Asosiy va o‘zbekcha sahifalarni, AI ko‘magi haqidagi izohlarni va tashqi profil manzillarini tekshiring. Ishchi branch ommaviy repoda ko‘rinadi. Egasi tasdiqlamaguncha uni `main`ga birlashtirmang va Pages manbasini o‘zgartirmang.

## Tasdiqdan keyin

1. `main`ga boshqa o‘zgarishlar kirgan bo‘lsa, ishchi branch bilan farqlarini ko‘rib chiqing va testlarni takrorlang.
2. GitHub’da asosiy branch sifatida `main`, taqqoslash uchun `design/transit-atlas`ni tanlang. Pull request orqali tekshirilgan o‘zgarishlarni birlashtiring.
3. Pages sozlamalarida kutilgan manba `main` va `/(root)`. Tayyor HTML fayllari repoda mavjud. `.nojekyll` statik fayllarni o‘z holida uzatish uchun qo‘shilgan. Alohida build workflow talab qilinmaydi.
4. [Actions](https://github.com/sadulla7/sadulla7.github.io/actions) ichida aynan yangi commitning Pages jarayonini kuzating. Muvaffaqiyatli tugagach [bosh sahifa](https://sadulla7.github.io/), [o‘zbekcha sahifa](https://sadulla7.github.io/uz/), loyiha manzillari va `/sitemap.xml`ni tekshiring. Brauzerda keshlangan eski versiya ko‘rinsa, majburiy yangilang.

## Qaytarish

Agar yangi versiya chiqarilgandan keyin muammo aniqlansa, GitHub’da o‘sha pull request uchun **Revert** orqali yangi qaytarish taklifini tayyorlang. Farqni zaxira branch bilan tekshiring. Keyingi o‘zgarishlarni ham saqlash uchun qaytarish taklifini alohida ko‘rib chiqing. Tarixni majburan qayta yozish kerak emas.

Manba sozlamalari bo‘yicha [GitHub Pages rasmiy qo‘llanmasi](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

# SK. Atlas · A World in Motion · 3.1

2026-12-16 · G4 · Egasi ko‘rib chiqishi uchun tayyorlangan versiya

[Manba](https://github.com/sadulla7/sadulla7.github.io/tree/feature/world-in-motion) · [Avvalgi Atlas bilan solishtirish](https://github.com/sadulla7/sadulla7.github.io/compare/design/atlas-volume-iii...feature/world-in-motion) · [Qarorlar](DECISIONS.md) · [Sinovlar](QA.md) · [Qabul jadvali](ACCEPTANCE.json) · [Nashr va qaytarish](DEPLOYMENT.md)

## Ko‘rib chiqish yo‘li

`Atlas-Motion.html`ni brauzerda oching. Birinchi ekranda **UZ**ni tanlang. Globusdan Londonni topib, sahifani pastga suring. Yo‘nalish ombor sxemasiga ulanadi. Ombor loyihasini oching, qaysi natijalar simulyatsiyaga tegishli ekanini ko‘ring. Mundarija orqali Tajriba xonasiga o‘ting. Buyurtma nuqtasida yetkazish muddatini 5 kundan 9 kunga o‘zgartiring. Kunlik talab 100 va qo‘shimcha zaxira 150 bo‘lsa, chegara 650 dan 1 050 ga ko‘tariladi. Keyin yo‘l modelida B–C ni yoping. Eng qisqa masofa 5 km dan 8 km ga o‘tadi.

`Atlas-Review.jpg`da to‘rtta ko‘rinish, `Atlas-Desktop.mp4` va `Atlas-Mobile.mp4`da haqiqiy brauzer oqimi bor. `Atlas-Evidence.zip` oldingi va yangi ekranlar bilan sinov jurnallarini birlashtiradi. Bu ko‘rib chiqish fayllari sayt repozitoriysidan alohida beriladi.

## O‘zgarishlar

- G0–G1 · W01–W03. [Asl sayt](https://github.com/sadulla7/sadulla7.github.io/commit/312c6bc9fe35e7340666a9cfb6f3f506c4588cd0) va [avvalgi Atlas](https://github.com/sadulla7/sadulla7.github.io/commit/995bf95bcb5d00bce6b01ffb8b90081141adfa99) saqlandi. Vizual manbalar, amaldagi tuzilma, yangi sahifalar va faktlar o‘rtasidagi farqlar qayd etildi.
- G2 · W04–W09. [Modellar va qarorlar](https://github.com/sadulla7/sadulla7.github.io/commit/138e42d3a7146196bc2240af5961e3e310f1937f), [yangi sahifalar va sinovlar](https://github.com/sadulla7/sadulla7.github.io/commit/951c4c02a4c346e1ecb80ac1d6575a9c1482766e). `/profile/` ish beruvchiga qisqa yo‘l beradi. `/contact/`da ikkita tasdiqlangan profil bor. Uch loyiha manba, hissa, AI ko‘magi va cheklovlarni ko‘rsatadi. Formulalar va rasmlar tekshiriladi. [Kontent qo‘llanmasi](CONTENT.md) mustaqil tahrirlashni tushuntiradi.
- W10–W14. O‘nta yo‘nalish xaritasi, qidiriladigan arxiv, kitoblar, qaydlar va o‘quv yo‘li saqlandi. Globusdan omborga o‘tish, talab grafigi, hisob va yakuniy ufq bir-biriga bog‘landi. Prognoz sun’iy ma’lumotda ikkita usulni teng davrlar bo‘yicha solishtiradi.
- W15–W16. Galereya va qiziqishlar ko‘rib chiqishga tayyor. Yo‘l tajribasi masofa va vaqtni alohida hisoblaydi. Uch avvalgi tajriba bilan jami oltita model mavjud. Ochiq sertifikat, yuklanadigan CV va portret yo‘q. Ixtiyoriy umumiy tungi mavzu kiritilmadi. Globusning ikkita ko‘rinishi saqlandi.
- G3 · W17. Mahalliy sinovlar bajarildi. To‘rtta bandga egasining qarori zarur. Raqamlar simulyatsiya va o‘quv misollari doirasida. Yangi saytning jonli ishlashi hali tekshirilmagan.

| Ustuvorlik | O‘tdi | Xato | Tasdiq kutilmoqda |
| --- | ---: | ---: | ---: |
| P0 | 15 | 0 | 2 |
| P1 | 3 | 0 | 1 |
| P2 | 1 | 0 | 1 |
| Jami | 19 | 0 | 4 |

## G4 · W18 · Egasi ko‘radigan bandlar

1. **A15 va A22**. [Rasm ro‘yxati](../content/media-manifest.json) va galereyani tekshiring. AXON 2 oynasi, AELDIS menyusi, ML2 gistogrammalari va Nash taqdimoti sarlavhasining kesilgan parchalarini ommaga ko‘rsatishga ruxsat kerak. Konsept rasmlarining tavsifini ham tekshiring. Ruxsat bo‘lmasa, tegishli fayl va bog‘lanishlarni nashr tarkibidan chiqaring.
2. **A21**. AI yordamida tayyorlangan uchta maqola va ularning sanalari, `Now`, yettita kitob hamda qiziqishlarni ko‘ring. Kitob o‘qib tugatilgani yoki shaxsiy xulosa haqida taxmin kiritilmadi. Ta’lim boshlangan yillar, rasmiy daraja va malaka da’volari qo‘shilmadi.
3. **A17**. Profil, loyihalardagi shaxsiy hissa, AI izohlari va cheklovlarni tekshiring. AXON 3 taqqoslashlari avvalgi Atlasda berilgan simulyatsiyaga tegishli. Bu bosqichda dastlabki simulyatsiya takrorlanmadi. ML2 gistogrammasi boshqa mashqni ko‘rsatadi. Shaxsiy xizmatning ichki kodi yoki yozuvlari ishlatilmadi. Birlashtirish va nashrga alohida aniq rozilik kerak.

## G5 · W19 · Kutilmoqda

Bu branch uchun nashrga ruxsat qayd etilmagan. Pull request, `main`ga birlashtirish, Pages manbasini almashtirish va jonli versiyani yangilash bajarilmadi. Egasi roziligidan so‘ng [nashr tartibi](DEPLOYMENT.md) bo‘yicha qabul jadvali, ruxsatlar, yakuniy sinov va joylash natijalarini yangilang. Zaruratda pull requestni Revert orqali qaytaring.

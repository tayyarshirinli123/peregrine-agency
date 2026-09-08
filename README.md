# peregrine agency — vebsayt

Statik, çoxsəhifəli korporativ sayt. Build addımı, framework və ya asılılıq yoxdur —
istənilən statik hostinqə (GitHub Pages, Netlify, Cloudflare Pages, adi nginx) olduğu kimi qoyulur.

**Mövqe:** Biznesinizin işlədiyi sistemləri qururuq.
**Dil:** Azərbaycan dili (`lang="az"`).

---

## Səhifələr

| Fayl | Səhifə |
|---|---|
| `index.html` | Ana səhifə |
| `proqram.html` | Fərdi proqram və proses avtomatlaşdırması |
| `texniki-aletler.html` | Texniki alətlər |
| `reqemsal-marketinq.html` | Performans reklamları |
| `kommersiya-senedleri.html` | Kommersiya sənədləri |
| `texniki-senedlesme.html` | Texniki sənədləşmə |
| `hesablar.html` | Şirkət hesablarının açılması |
| `haqqimizda.html` | Haqqımızda |
| `elaqe.html` | Əlaqə |

## Struktur

```
.
├── *.html                    # səhifələr (hər biri özlüyündə tam)
├── assets/
│   ├── css/style.css         # dizayn sistemi + komponentlər
│   ├── css/fonts.css         # @font-face (self-hosted)
│   ├── fonts/*.woff2         # Archivo · Inter Tight · JetBrains Mono (latin + latin-ext)
│   ├── js/main.js            # ~65 sətir vanilla JS, asılılıqsız
│   └── img/                  # logo və favicon (SVG)
├── robots.txt
├── sitemap.xml
└── .nojekyll                 # GitHub Pages üçün
```

## Dizayn sistemi

**Konsept: texniki vərəq.** Sayt mühəndis çertyoju kimi qurulub — 12 sütunlu sərt tor,
saç xətti ayırıcılar, nömrələnmiş bölmələr (§ 01, § 02 …), cədvəl şəklində məlumat və
tək bir "redline" qatı. Kart yoxdur, künc yuvarlaqlığı yoxdur, dekorativ qradiyent yoxdur.

| Token | Dəyər | Rol |
|---|---|---|
| `--ink` | `#2b2b2b` | mətn, çərçivə, logo |
| `--paper` | `#f4f1ea` | fon (incə nöqtəli tekstura ilə) |
| `--red` | `#ff622c` | yalnız siqnal: aktiv vəziyyət, qeyd, vurğu |

Törəmə neytrallar (`--graphite`, `--rule`, `--paper-2` …) vurğu rənginə doğru meyilli
isti bozlardır — təsadüfi boz deyil.

**Şriftlər** — hamısı dəyişkən (variable) və sayt daxilində saxlanılır:

| Rol | Şrift |
|---|---|
| Başlıqlar | **Archivo** (sənaye qrotesk, dəyişkən en oxu) |
| Mətn | **Inter Tight** |
| Etiket, rəqəm, cədvəl | **JetBrains Mono** |

## Hərəkət

Animasiya üç yerdə var və hər biri real məlumat daşıyır:

1. Səhifə yüklənəndə saç xətti ayırıcılar soldan sağa "çəkilir" (plotter effekti).
2. Başlıqdakı narıncı xətt oxunma mövqeyini göstərir.
3. Sıra və düymələrin hover vəziyyəti — geri bildirim.

Scroll ilə görünən bloklar, kursor effektləri, parallaks və səhifə keçidi **yoxdur** —
bunlar məzmuna heç nə əlavə etmir. `prefers-reduced-motion` tam dəstəklənir və
JavaScript söndürüldükdə saytın bütün məzmunu oxunaqlı qalır.

## Lokal işə salma

```bash
python3 -m http.server 8000
# və ya
npx http-server -p 8000
```

Sonra `http://localhost:8000`. Şriftlər CORS səbəbindən `file://` ilə tam yüklənmir —
mütləq HTTP üzərindən açın.

## GitHub Pages ilə yayımlama

Settings → Pages → Source: `main` branch, `/ (root)`. `.nojekyll` faylı artıq əlavə olunub.

---

## ⚠️ Yayımdan əvvəl dəyişdirilməli olanlar

Aşağıdakılar hazırda yer tutucudur (placeholder):

1. **Əlaqə məlumatları** — `salam@peregrine.az`, `+994 XX XXX XX XX`, WhatsApp linki
   (`https://wa.me/994000000000`). Hər HTML faylında `Ctrl+F` ilə əvəz edin.
2. **Domen** — `https://peregrine.az` (canonical, og, `sitemap.xml`, `robots.txt`).
3. **Qiymətlər** — mətndəki `[X] AZN`, `[X] AZN/ay` və `[X] iş günü` dəyərləri.
4. **Logo** — `assets/img/logo-mark.svg` və `favicon.svg` rəsmi logo faylına əsasən
   yenidən çəkilmiş **yaxınlaşdırmadır**. Orijinal SVG/PNG faylı ilə mütləq əvəz edilməlidir
   (eyni `viewBox`, eyni fayl adı — başqa dəyişiklik lazım deyil).
5. **Əlaqə forması** — hazırda backend yoxdur; forma məlumatları `mailto:` ilə e-poçt
   proqramına ötürülür. Formspree, Web3Forms və ya öz endpoint-inizlə əvəz edilə bilər
   (`assets/js/main.js` → `misc()`).

## Lisenziya

Məzmun və brend materialları peregrine agency-yə məxsusdur.
Şriftlər SIL Open Font License 1.1 altında paylanır.

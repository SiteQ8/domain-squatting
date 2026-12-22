<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Phishing Detector">
  </picture>
</p>
<!-- /logo -->

# Phishing Detector

Phishing Detector is a page that takes a list of domain names and the brands you protect, and marks the names that imitate them. For each one it shows the part that does it, the way it does it and how alike the two are.

**[Open the page](https://siteq8.github.io/domain-squatting/)**

![The page with its sample list](docs/about/shot-en.webp)

It runs in the browser and sends nothing anywhere, so a list from your own DNS log or mail gateway stays with you. To run your own copy:

```bash
git clone https://github.com/SiteQ8/domain-squatting.git
cd domain-squatting
python3 -m http.server 8000 --directory docs
```

`node tests/judge.test.js` asks the page's own code about names of every kind in the table below.

## The ways it knows

A name is tried against each brand in this order, and the first way that fits is the one shown.

| Way | Example, with `paypal` on the list | Risk |
|---|---|---|
| The same name | `paypal.example`. The page cannot know which endings are yours, so it asks you to check | Check |
| The brand as a subdomain | `paypal.account-update.example` | High |
| The brand inside a longer name | `secure-paypal.example` | High |
| A look-alike letter | `paypa1-secure.example` with the digit 1, or `xn--pypal-4ve.example`, which is `pаypal.example` with a Cyrillic letter | High |
| A typing slip | `paypl-support.example`, up to the number of letters you allow, 2 at first, and only one in a part of three letters | High |
| A close spelling | Further than a slip and still alike by the percentage you choose, 80 at first | High above 90%, medium below |

- Names in their `xn--` form are turned back into letters before they are compared.
- `.com.kw`, `.gov.sa`, `.co.uk` and endings like them count as one ending.
- Look-alike letters are 1 for l, 0 for o, letters with an accent, and 21 Cyrillic, Greek and Armenian letters.

**Save as CSV** writes the table to a file that opens in Excel with every alphabet intact.

## Limits

- It reads the list you give it. It does not search for names by itself. [PhishWatch](https://github.com/SiteQ8/PhishWatch) and [Tawash](https://github.com/SiteQ8/Tawash) do.
- Short brands are close to ordinary words: `apple` and `apply` are one letter apart. Lower the number of letters that may differ when your brand has five letters or fewer.
- A likeness is a reason to ask, not a charge against the owner of a site.

The names on the page are made up, and the brands in them only serve as examples.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Phishing Detector is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). When a way of imitating a name turns up that the page does not know, it is added with its name and an example, and the book then explains it. It adds:

- Five ways to imitate a domain name, with an example of each (chapter 2, Threat Actors and Landmark Incidents)
- Letters that look the same in two alphabets, and what they turn into on a certificate (chapter 7, Cryptography and Trust Infrastructure)
- How to sift a long list of domains before it reaches an analyst (chapter 19, Security Operations, Threat Intelligence and Incident Response)

The [About page](https://siteq8.github.io/domain-squatting/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

صفحة تلصق فيها قائمة بأسماء النطاقات وتكتب العلامات التي تحميها، فتبين لك الأسماء التي تقلدها وطريقة كل منها.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

إذا ظهرت طريقة تقليد لا تعرفها الصفحة أضيفت إليها باسمها ومثالها، ثم جاء شرحها في الكتاب.

- خمس طرق لتقليد أسماء النطاقات مع مثال على كل طريقة (الفصل 2، التهديدات والمهاجمون)
- الحروف المتشابهة بين الأبجديات، وما تبدو عليه في الشهادة (الفصل 5، التشفير)
- تصفية قائمة طويلة من النطاقات قبل أن تصل إلى المحلل (الفصل 14، مراقبة الأمن والعمليات الأمنية)

في [صفحة عن الأداة](https://siteq8.github.io/domain-squatting/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).

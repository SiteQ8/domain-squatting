# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Phishing Detector

<!-- film -->
![Ten seconds of the page: nine names, seven of them carrying the brand](docs/about/flow.gif)

Paste a list of domains and see which ones imitate your name, and by what trick.

**[Open it](https://siteq8.github.io/domain-squatting/)** | [How it works](https://siteq8.github.io/domain-squatting/about/) | [بالعربية](#بالعربية)
<!-- /film -->

Phishing Detector is a page that takes a list of domain names and the brands you protect, and marks the names that imitate them. For each one it shows the part that does it, the way it does it and how alike the two are.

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
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Chapter 2 of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), explains these tricks one by one. When a new one turns up, I add it here with an example and explain it there.

Phishing Detector is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
الصق قائمة نطاقات، وتعرف أيها يقلد اسمك وبأي حيلة.

**[افتحها](https://siteq8.github.io/domain-squatting/)** | [شرحها](https://siteq8.github.io/domain-squatting/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

فصل التهديدات في كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) يشرح هذه الحيل واحدة واحدة، وإذا ظهرت حيلة جديدة أضفتها هنا بمثالها ثم شرحتها هناك.

&rlm;Phishing Detector من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).

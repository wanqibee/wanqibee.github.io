# Wanqi Bi · Academic Homepage

Bilingual academic homepage based on [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io).

- Website: https://wanqibee.github.io/
- Default language: English. Use the top-right button to switch to Chinese.
- Chinese link: https://wanqibee.github.io/?lang=zh
- Profile, publications, projects and conference participation: `_data/homepage.yml`.
- Layout: `_includes/homepage-content.html`, `_includes/author-profile.html` and `_includes/masthead.html`.
- Styling and language switch: `assets/css/homepage.css` and `assets/js/language.js`.

Academic background is described only in About Me. Publications and submitted manuscripts are labeled separately. The year and issue of the article in《中国文化论丛》are left unspecified because they have not been supplied.

## Publishing

The account name is `wanqibee`, and the repository name is `wanqibee.github.io`.

```yaml
url: "https://wanqibee.github.io"
baseurl: ""
repository: "wanqibee/wanqibee.github.io"
```

GitHub Pages publishes from `main / (root)`. No custom domain is needed.

## Maintenance sources

- [Chaohui He’s official profile](https://rxgdyjy.sdu.edu.cn/info/1145/3359.htm)
- [Zexun Du’s official profile](https://www.rxgdyjy.sdu.edu.cn/info/1145/3365.htm)
- [Library Tribune indexing information](https://lib.haust.edu.cn/info/1810/7088.htm)
- [Chinese Books and Sinology](https://rwskjournals.sdu.edu.cn/kwdh/jkdh/hjyhx.htm)

Google Scholar citation collection remains opt-in via the `ENABLE_GOOGLE_SCHOLAR` repository variable. Forked workflows also need to be enabled in Actions before using that optional feature.

The original template license is retained. The source CV is not published.

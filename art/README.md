# Small pictures (painted style)
Icons, question pictures (`q-…`), Word Scrolls and the logo are drawn here and saved to `app/pics/` (`icon/`, `question/`, `words/`).
- `style.py`: the look (warm colours, flat patches of shade, one thick dark outline)
- `icons.py`: each picture, in a 0-100 box. Add a new one here.
- `python3 make.py q-bus` makes one picture; no name = all of them. Then add its key to `app/pics/pics.js` and to the same list in `app/shell/js/pictures.js`.
- In a sea: `QPIC('bus')` shows `q-bus` (any sea). In the shell: `PICI('i-coin')`.
`logo-s.webp` is `logo.webp` at 160 px; `i-cup.webp` is `cup-gold.png` at 128 px.

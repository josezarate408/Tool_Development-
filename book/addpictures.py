"""Insert (or refresh) the illustrated "chapter in pictures" section of a chapter.

Usage: python3 book/addpictures.py 3-4-sem   (or no argument for every file in book/pictures/)
The block from book/pictures/<file>.md goes just before the chapter's first "## " heading,
between marker comments so running this again replaces it.
"""
import pathlib, re, sys
here = pathlib.Path(__file__).parent
names = sys.argv[1:] or sorted(p.stem for p in (here / "pictures").glob("*.md"))
for n in names:
    src = here / "src" / f"{n}.Rmd"
    s = src.read_text()
    s = re.sub(r"\n<!-- pictures:start -->.*?<!-- pictures:end -->\n", "\n", s, flags=re.S)
    block = (here / "pictures" / f"{n}.md").read_text().strip()
    m = re.search(r"^## ", s, flags=re.M)
    s = s[:m.start()] + "<!-- pictures:start -->\n" + block + "\n\n<!-- pictures:end -->\n\n" + s[m.start():]
    src.write_text(s)
    print("pictures ->", n)

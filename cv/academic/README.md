# Academic CV

[Read the CV](./cv.md) or [download the PDF](./Mohan_Qiao_Academic_CV.pdf).

`cv.md` contains the English academic CV and research abstracts. `build.ts` converts its small Markdown dialect to LaTeX and checks internal links. Page comments control the four-page layout; headings supply matching Markdown and PDF destinations.

## Build

Requires Bun and XeLaTeX, with Times New Roman and Arial installed.

```bash
bun cv/academic/build.ts
mkdir -p cv/academic/.build
xelatex -interaction=nonstopmode -halt-on-error -output-directory=cv/academic/.build cv/academic/cv.tex
xelatex -interaction=nonstopmode -halt-on-error -output-directory=cv/academic/.build cv/academic/cv.tex
cp cv/academic/.build/cv.pdf cv/academic/Mohan_Qiao_Academic_CV.pdf
```

Render and inspect all four pages after changing the text. The second LaTeX pass resolves the page count. Internal links, external contact links, and six project status lines should remain intact.

The public files contain the CV and build inputs only. Private research records and editorial notes are not included.

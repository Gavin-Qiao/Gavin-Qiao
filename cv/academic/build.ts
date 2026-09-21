import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Deliberately small Markdown dialect: headings, paragraphs, bullets, links,
// bold spans, and explicit page comments. cv.md is the editorial source.
const root = dirname(new URL(import.meta.url).pathname);
const input = resolve(root, "cv.md");
const output = resolve(root, "cv.tex");
const text = readFileSync(input, "utf8");
const pages = (text.match(/<!-- page:/g) ?? []).length + 1;
if (pages !== 4) throw new Error(`Expected four editorial pages, found ${pages}`);
if (/[\u2011\u2013\u2014]/.test(text)) throw new Error("Use plain hyphens in the editorial source");

function escape(s: string): string {
  return s.replace(/[\\{}%&#_$~^]/g, c => ({
    "\\": "\\textbackslash{}", "{": "\\{", "}": "\\}", "%": "\\%", "&": "\\&",
    "#": "\\#", "_": "\\_", "$": "\\$", "~": "\\textasciitilde{}", "^": "\\textasciicircum{}"
  }[c]!));
}
function slug(s: string): string {
  return s.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, "").replace(/ /g, "-");
}
const anchors = new Set([...text.matchAll(/^## (.+)$/gm)].map(m => slug(m[1])));
for (const match of text.matchAll(/\]\(#([^)]+)\)/g)) {
  if (!anchors.has(match[1])) throw new Error(`Broken internal link: ${match[1]}`);
}
function inline(s: string): string {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let out = "", at = 0;
  for (const match of s.matchAll(pattern)) {
    out += escape(s.slice(at, match.index));
    if (match[1]) out += match[2].startsWith("#")
      ? `\\hyperlink{${escape(match[2].slice(1))}}{${escape(match[1])}}`
      : `\\href{${escape(match[2])}}{${escape(match[1])}}`;
    else out += `\\textbf{${escape(match[3])}}`;
    at = match.index! + match[0].length;
  }
  return out + escape(s.slice(at));
}

const blocks = text.trim().split(/\n\s*\n/);
const rendered: string[] = [];
let firstPage = true, afterName = 0;
for (const block of blocks) {
  if (block.startsWith("<!-- page:")) {
    const parts = block.replace(/^<!-- page:\s*/, "").replace(/\s*-->$/, "").split(" | ");
    rendered.push(`\\newpage\n\\researchpage{${inline(parts[0])}}{${inline(parts[1] ?? "")}}`);
    firstPage = false;
  } else if (block.startsWith("# ")) {
    rendered.push(`\\name{${inline(block.slice(2))}}`); afterName = 2;
  } else if (block.startsWith("### ")) {
    const parts = block.slice(4).split(" || ");
    rendered.push(`\\entry{${inline(parts[0])}}{${inline(parts[1] ?? "")}}`);
  } else if (block.startsWith("## ")) {
    const heading = block.slice(3);
    rendered.push(`\\${firstPage ? "cvsection" : "researchsection"}{\\hypertarget{${slug(heading)}}{}${inline(heading)}}`);
  } else if (block.startsWith("- ")) {
    const items = block.split("\n");
    if (items.some(x => !x.startsWith("- "))) throw new Error("Mixed list block");
    rendered.push("\\begin{cvitems}\n" + items.map(x => "\\item " + inline(x.slice(2))).join("\n") + "\n\\end{cvitems}");
  } else if (block.startsWith("**Status:**")) {
    rendered.push(`\\statusline{${inline(block)}}`);
  } else if (block.startsWith("**Methods:**")) {
    rendered.push(`\\methodline{${inline(block)}}`);
  } else if (afterName > 0) {
    rendered.push(`\\${afterName === 2 ? "identity" : "contacts"}{${inline(block)}}`); afterName--;
  } else {
    rendered.push(inline(block.replace(/\n/g, " ")) + "\\par");
  }
}

const preamble = String.raw`% !TEX program = xelatex
% Generated from cv.md by build.ts. Edit the Markdown, then rebuild.
\documentclass[11pt,a4paper]{article}
\usepackage[margin=20mm,top=17mm,bottom=19mm,headheight=12pt,headsep=8mm]{geometry}
\usepackage{fontspec}
\setmainfont{Times New Roman}
\setsansfont{Arial}
\usepackage{xcolor}
\definecolor{ink}{HTML}{171717}
\definecolor{muted}{HTML}{505050}
\definecolor{rulegray}{HTML}{BBBBBB}
\definecolor{linkink}{HTML}{204B70}
\usepackage[colorlinks=true,linkcolor=linkink,urlcolor=linkink,unicode]{hyperref}
\hypersetup{pdftitle={Mohan Qiao | Academic CV and research overview},pdfauthor={Mohan Qiao},pdfsubject={Research portfolio, September 2026}}
\usepackage{fancyhdr}
\pagestyle{fancy}
\fancyhf{}
\fancyfoot[L]{\sffamily\fontsize{8}{10}\selectfont\color{muted}Mohan Qiao\enspace |\enspace Academic CV and research overview}
\fancyfoot[R]{\sffamily\fontsize{8}{10}\selectfont\color{muted}September 2026\enspace |\enspace\thepage/\pageref*{cvlast}}
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}
\setlength{\parindent}{0pt}
\setlength{\parskip}{4pt}
\setlength{\emergencystretch}{1.8em}
\hyphenpenalty=500
\widowpenalty=10000
\clubpenalty=10000
\raggedbottom
\newcommand{\name}[1]{{\fontsize{26}{29}\selectfont #1}\par\vspace{2pt}}
\newcommand{\identity}[1]{{\sffamily\fontsize{9.2}{12}\selectfont #1}\par}
\newcommand{\contacts}[1]{{\sffamily\fontsize{8.8}{11}\selectfont\color{muted}#1}\par\vspace{2pt}\hrule height .7pt\vspace{2pt}}
\newcommand{\cvsection}[1]{\par\vspace{5pt}{\sffamily\bfseries\fontsize{11.1}{13}\selectfont #1}\par\vspace{1pt}}
\newcommand{\researchsection}[1]{\par\vspace{8pt}{\sffamily\bfseries\fontsize{12.5}{15}\selectfont #1}\par\vspace{1pt}}
\newcommand{\entry}[2]{\par\vspace{3pt}{\bfseries #1}\hfill{\fontsize{9}{11}\selectfont\color{muted}#2}\par\vspace{-2pt}}
\newcommand{\statusline}[1]{{\sffamily\fontsize{9.3}{11.5}\selectfont\color{muted}#1}\par\vspace{3pt}}
\newcommand{\methodline}[1]{{\fontsize{10}{12.5}\selectfont #1}\par}
\newcommand{\researchpage}[2]{\fontsize{10.5}{13}\selectfont{\fontsize{21}{25}\selectfont #1}\par{\sffamily\fontsize{9.5}{12}\selectfont\color{muted}#2}\par\vspace{4pt}{\color{rulegray}\hrule height .5pt}\vspace{5pt}}
\newenvironment{cvitems}{\begin{list}{\textbullet}{\setlength{\leftmargin}{12pt}\setlength{\labelwidth}{7pt}\setlength{\labelsep}{5pt}\setlength{\itemsep}{2pt}\setlength{\parsep}{0pt}\setlength{\topsep}{3pt}\setlength{\partopsep}{0pt}}}{\end{list}}
\begin{document}
\color{ink}
\fontsize{10.3}{12.4}\selectfont
`;
mkdirSync(root, {recursive: true});
writeFileSync(output, preamble + rendered.join("\n\n") + "\n\\label{cvlast}\n\\end{document}\n");
console.log(JSON.stringify({source: input, output, editorialPages: pages, words: text.split(/\s+/).length}));

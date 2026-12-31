---
layout: default
title: FUF and SURGE
permalink: /fuf/
---
## FUF and SURGE

**FUF and SURGE generate English sentences from structured descriptions of their content.**

* **FUF** (Functional Unification Formalism) is an interpreter, written in Common Lisp, for a language based on functional unification and designed for building text generation applications.
* **SURGE** is a large syntactic realization grammar of English written in FUF.

FUF was developed by Michael Elhadad, and SURGE by Michael Elhadad and Jacques Robin, between 1987 and 1994.

[Download FUF 5.4 and SURGE 2.4]({{ "/fuf/fuf54-surge24.zip" | relative_url }}) (source, December 2026) · [GitHub](https://github.com/melhadad/fuf) · [FUF manual]({{ "/fuf/fuf-manual-5.2.pdf" | relative_url }}) (PDF, version 5.2)

### New: SURGE 2.4 (December 2026)

SURGE 2.4 corrects errors of SURGE 2.2, adds constructions and has a better morphology. It can now also say sentences like these:

* *"Which letter did Ruth open?"*, *"It was Ruth who opened the letter."*, *"This letter, Ruth opened."*
* *"Ruth only opened the letter."*, *"Ruth, however, slept."*, *"Ruth slept, didn't she?"*
* *"There seems to be a problem."*, *"The more Ruth sleeps, the happier she is."*

The tense can be given directly, or as a temporal pattern: how the times of event, reference and speech follow each other.

Inputs written for SURGE 2.2 can still be used, but some defaults have changed: for example, contractions such as *"didn't"* are now the default. Some of the improvements follow SURGE 2.3 by Charles Callaway. See [what is new in SURGE 2.4](https://github.com/melhadad/fuf/blob/main/surge/doc/update.2.4.md), with example inputs.

SURGE 2.2 is still available: [source]({{ "/fuf/fuf54.zip" | relative_url }}) · [on GitHub](https://github.com/melhadad/fuf/tree/surge-2.2).

### Example

This input describes a clause, its process and its participants:

```lisp
((cat clause)
 (proc ((type ascriptive)
        (mode attributive)))
 (partic ((carrier ((lex "car")
                    (cat common)
                    (distance near)))
          (attribute ((lex "expensive")
                      (cat ap))))))
```

SURGE produces *"This car is expensive."* Adding `(tense past)` to the clause gives *"This car was expensive."*

### Prebuilt versions (December 2026)

This is the quickest way to try FUF and SURGE. Each download is a single program with everything included, so you do not need to install Lisp.

| System | Download | Requires |
|---|---|---|
| Mac | [surge-mac-arm64]({{ "/fuf/surge-mac-arm64-2026-12-30.zip" | relative_url }}) (12 MB) | Apple silicon (M1 or later), macOS 12 or later |
| Windows | [surge-windows-x64]({{ "/fuf/surge-windows-x64-2026-12-30.zip" | relative_url }}) (13 MB) | 64-bit Windows 10 or later |
| Linux | [surge-linux-x64]({{ "/fuf/surge-linux-x64-2026-12-30.zip" | relative_url }}) (13 MB) | 64-bit Intel or AMD processor, glibc 2.35 or later (such as Ubuntu 22.04) |

All three were built on December 30, 2026, with SBCL 2.6.11 (released November 29, 2026). They contain FUF 5.4, SURGE 2.4, the SURGE test inputs and a notebook.

**Mac.** In Terminal, enter:

```
curl -LO https://bgunlp.github.io/fuf/surge-mac-arm64-2026-12-30.zip
unzip surge-mac-arm64-2026-12-30.zip
cd surge-mac
./surge
```

If you download the file with a browser instead, macOS may refuse to open the program because it is not signed by a registered developer. To allow it, run `xattr -d com.apple.quarantine surge` in the `surge-mac` folder.

**Windows.** Download the file, right-click it and choose *Extract All*. Then open the `surge-windows` folder and double-click `surge.exe`. Windows may show a warning because the program is not signed. To continue, choose *More info*, then *Run anyway*.

**Linux.** In a terminal, enter:

```
curl -LO https://bgunlp.github.io/fuf/surge-linux-x64-2026-12-30.zip
unzip surge-linux-x64-2026-12-30.zip
cd surge-linux
./surge
```

**On all systems**, try one of the included tests at the `*` prompt:

```lisp
(test :item 't1)
```

You can then go straight to [Generate a sentence](#generate-a-sentence). To leave, enter `(sb-ext:exit)`.

### Notebook

The prebuilt versions include a Jupyter notebook with examples: testing inputs, turning a sentence into questions, and generating a clause in every tense. You need [Python](https://www.python.org/downloads/) 3.9 or later, but not Docker or Lisp.

Open a terminal in the unzipped folder (`surge-mac`, `surge-windows` or `surge-linux`) and enter:

| System | Command |
|---|---|
| Mac, Linux | `python3 start-notebook.py` |
| Windows | `py start-notebook.py` |

The notebook opens in your browser. The first run needs an internet connection and takes a minute or two, because it downloads Jupyter into a folder called `jupyter` next to the program. Nothing is installed elsewhere. To stop the notebook, press Ctrl+C in the terminal.

On Ubuntu and Debian, you may first need to run `sudo apt install python3-venv`.

### Docker

If you prefer [Docker](https://docs.docker.com/get-started/get-docker/), you can run the same notebook in a container. This also works on systems without a prebuilt version, such as Intel Macs. Build the image once, which takes a few minutes:

```
docker build -t fuf https://github.com/melhadad/fuf.git
```

Then start it, and open [http://localhost:8888](http://localhost:8888) in your browser:

```
docker run --rm -p 127.0.0.1:8888:8888 fuf
```

The notebook has no password, so keep `127.0.0.1` in the command: it blocks connections from other computers. Your changes are lost when the container stops. To keep your own notebooks, share a folder with the container and save them in `work`:

```
docker run --rm -p 127.0.0.1:8888:8888 -v "$PWD/notebooks:/home/surge/work" fuf
```

To use the Lisp prompt instead of the notebook, run `docker run --rm -it fuf surge`.

### Install from source

1. Install [SBCL](https://www.sbcl.org/platform-table.html), a Common Lisp compiler. On macOS with Homebrew, use `brew install sbcl`.
2. Get the source, which is on [GitHub](https://github.com/melhadad/fuf). Either unzip [fuf54-surge24.zip]({{ "/fuf/fuf54-surge24.zip" | relative_url }}) in your home folder, or run `git clone https://github.com/melhadad/fuf.git` there. Both create a folder called `fuf`.
3. Start `sbcl` and enter:

```lisp
(require :asdf)
(asdf:initialize-source-registry
  '(:source-registry (:tree (:home "fuf"))
                     :inherit-configuration))
(asdf:load-system :surge24)
(in-package :fug5)
```

In SURGE 2.2 this system was called `surge22`.

The first load compiles the system and prints many warnings, which you can ignore.

To avoid retyping the first two commands, put them in a file called `.sbclrc` in your home folder.

These steps were tested with SBCL 2.6.11 on macOS.

### Generate a sentence

Use `uni-string` to turn an input into a sentence:

```lisp
(uni-string
  '((cat clause)
    (tense past)
    (proc ((type ascriptive) (mode attributive)))
    (partic ((carrier ((lex "car") (cat common)
                       (distance near)))
             (attribute ((lex "expensive") (cat ap)))))))
```

The easiest way to write a new input is to start from a similar one in `fuf/surge/inputs`. The inputs for what is new in SURGE 2.4 are in `surge24.lisp`, and those for temporal patterns in `tpattern.lisp`.

### Test your inputs

`def-test` pairs an input with the sentence you expect:

```lisp
(def-test my-test
  "This car is expensive."
  ((cat clause)
   (proc ((type ascriptive) (mode attributive)))
   (partic ((carrier ((lex "car") (cat common)
                      (distance near)))
            (attribute ((lex "expensive") (cat ap)))))))

(test :item 'my-test)
```

If you keep tests in a file, start it with `(in-package :fug5)`. A successful test ends like this:

```
MY-TEST --> "This car is expensive."
[Used 173 backtracking points - 51 wrong branches - 11 undos]
OK
1 test run - 1 correct.
```

Otherwise, the output shows what went wrong:

| Output | Meaning |
|---|---|
| `Expected NIL` | No test has this name. |
| `Instead "<fail>"` | The input is not compatible with what SURGE expects. |
| `Instead` followed by another sentence | The input is valid but describes a different sentence. |
| `Unification stopped after 2001 backtracking points` | The search was too long. The input is too complex, or it leads the grammar into an exhaustive search. |

### Debug an input

Tracing shows each step of the unification:

```lisp
(trace-on)
(trace-level 30)  ; least detail
(trace-level 0)   ; most detail
(trace-off)
```

### Run the included tests

Loading a test system also runs its tests:

```lisp
(asdf:load-system :surge24-test)  ; SURGE
(asdf:load-system :fuf54-test)    ; FUF example grammars
```

All 3,252 SURGE tests and 551 word forms are correct with SBCL 2.6.11. A few tests of the older FUF example grammars fail.

### Use Emacs

For a more comfortable environment, use Emacs with [SLIME](https://slime.common-lisp.dev/), which you can install through [Quicklisp](https://www.quicklisp.org/beta/). Start Lisp with `M-x slime`, then enter the same commands as above.

### CFUF, a faster interpreter

CFUF is a C++ implementation of FUF by Mark Kharitonov, embedded in a Scheme interpreter. It was updated in December 2026 to build on current Mac and Linux systems. It runs the 1999 version of SURGE, typically 4 to 6 times faster than FUF on SBCL, though FUF handles a few inputs that CFUF does not.

[Demo and explanations]({{ "/cfuf/" | relative_url }}) · [GitHub](https://github.com/melhadad/cfuf) · [Thesis]({{ "/theses/mark-kharitonov-msc-1999.pdf" | relative_url }}) (PDF)

### License

FUF and SURGE are copyright 1987–2027 Michael Elhadad and released under the [MIT License](https://github.com/melhadad/fuf/blob/main/LICENSE).

### Papers

* Michael Elhadad, Jacques Robin. [An Overview of SURGE: a Reusable Comprehensive Syntactic Realization Component](https://aclanthology.org/W96-0501/). *INLG 1996*.
* Michael Elhadad, Kathleen McKeown, Jacques Robin. [Floating Constraints in Lexical Choice](https://aclanthology.org/J97-2001/). *Computational Linguistics* 23(2), 1997.
* Michael Elhadad. [Types in Functional Unification Grammars](https://aclanthology.org/P90-1020/). *ACL 1990*.
* Michael Elhadad. [Using Argumentation to Control Lexical Choice: A Functional Unification Implementation]({{ "/theses/michael-elhadad-phd-1993.pdf" | relative_url }}). PhD thesis, Columbia University, 1993.
* Jacques Robin. [Revision-Based Generation of Natural Language Summaries Providing Historical Background: Corpus-Based Analysis, Design, Implementation and Evaluation](https://doi.org/10.7916/D83203ZF). PhD thesis, Columbia University, 1994.

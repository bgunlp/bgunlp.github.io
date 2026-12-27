---
layout: default
title: Hebrew NLP
permalink: /hebrew/
---
## Hebrew NLP

**We build tools, corpora and models for processing modern Hebrew, from word analysis to parsing and semantics.**

Work on Hebrew medical text is described in the [Medical NLP]({{ "/medical/" | relative_url }}) project.

### Morphology

* **Morphological disambiguation**: choosing the right analysis of each word in context, without annotated training data.
  [Paper](https://aclanthology.org/P06-1084/) (ACL 2006) · [Meni Adler's PhD thesis]({{ "/archive/nlpproj/pub/meni-thesis.pdf" | relative_url }}) (2007)
* **Unknown words and tagger initialization.**
  [Unknown words](https://aclanthology.org/P08-1083/) (ACL 2008) · [Initialization](https://aclanthology.org/P08-1085/) (ACL 2008)
* **Annotation decisions**: how to tag participles, modals and clitics.
  [Participles](https://aclanthology.org/L08-1241/) (LREC 2008) · [Modals](https://aclanthology.org/W07-0808/) (ACL 2007 Workshop) · [Clitics](https://aclanthology.org/L08-1536/) (LREC 2008)
* **Tools and data**: [Hebrew tokenizer]({{ "/archive/nlpproj/hebtokenizer.html" | relative_url }}) · [automatically annotated Haaretz corpus]({{ "/archive/nlpproj/yoni/haaretz.bgu" | relative_url }}) (28 MB) and its [Python reader]({{ "/archive/nlpproj/yoni/BguCorpusReader.py" | relative_url }})

### Parsing

* **Dependency parsing**, including the EasyFirst parser.
  [EasyFirst](https://aclanthology.org/N10-1115/) (NAACL 2010) · [EasyFirst for Hebrew](https://aclanthology.org/W10-1412/) (SPMRL 2010) · [First Hebrew results](https://aclanthology.org/W09-3819/) (IWPT 2009) · [Annotation guidelines and examples]({{ "/archive/nlpproj/dependencyTrees.html" | relative_url }})
* **Constituency parsing**, with word segmentation and parsing done together.
  [Full system](https://aclanthology.org/J13-1007/) (Computational Linguistics 2013) · [Lattice parser](https://aclanthology.org/P11-2124/) (ACL 2011) · [Using a lexicon](https://aclanthology.org/E09-1038/) (EACL 2009) · [Joint model](https://aclanthology.org/P08-1043/) (ACL 2008)
* **Noun phrase chunking.**
  [Features for Hebrew](https://aclanthology.org/P06-1087/) (ACL 2006) · [Anchored learning](https://aclanthology.org/P07-1029/) (ACL 2007)
* **splitSVM**, a fast polynomial kernel classifier for NLP.
  [Paper](https://aclanthology.org/P08-2060/) (ACL 2008) · [Code]({{ "/archive/nlpproj/splitsvm/" | relative_url }})
* Yoav Goldberg's PhD thesis: [Automatic Syntactic Processing of Modern Hebrew]({{ "/archive/nlpproj/pub/yoav-phd.pdf" | relative_url }}) (2011)

### Semantics and topics

* **Hebrew FrameNet and semantic role labeling.**
  [Semantic role labeling](https://aclanthology.org/2020.lrec-1.727/) (LREC 2020) · [Code](https://github.com/bgunlp/hebrew_srl) · [Hebrew FrameNet](https://aclanthology.org/L16-1688/) (LREC 2016)
* **Named entity recognition**: thesis, annotation guidelines, tagged corpus and code.
  [Project page]({{ "/archive/nlpproj/naama/" | relative_url }})
* **Paraphrase identification**: Gabriel Stanovsky's MSc thesis, with data and code.
  [Project page]({{ "/archive/nlpproj/paraphrase/main.html" | relative_url }})
* **LemLDA**, topic modeling for Hebrew.
  [Description and package]({{ "/archive/nlpproj/LDAforHebrew.html" | relative_url }})

### Vowels, sounds and scanned text

* **Automatic vocalization (nikud)** of Hebrew verbs: Eran Tomer's MSc thesis, with resources.
  [Thesis]({{ "/archive/nlpproj/hebrew-vocalization/resources/main.pdf" | relative_url }}) (2012) · [Project page]({{ "/archive/nlpproj/hebrew-vocalization/" | relative_url }})
* **Hebrew OCR with vocalization**, using Tesseract.
  [Project page]({{ "/archive/nlpproj/hocr/" | relative_url }})
* **Transliteration of person names** into Hebrew.
  [Paper](https://arxiv.org/abs/1911.12022) (arXiv 2019)

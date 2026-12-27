---
layout: default
title: Medical NLP
permalink: /medical/
---
## Medical NLP

**We develop methods to extract information from medical text: patient notes, online health communities and the biomedical literature, in Hebrew and in English.**

The project started with Raphael Cohen's PhD research on medical Hebrew, in collaboration with Noémie Elhadad (Columbia University). It covers five topics:

* [Linking medical terms to UMLS](#linking-medical-terms-to-umls)
* [Redundancy in patient records](#redundancy-in-patient-records)
* [Classifying patient notes](#classifying-patient-notes)
* [Parsing biomedical text](#parsing-biomedical-text)
* [Health information for patients and clinicians](#health-information-for-patients-and-clinicians)

### Linking medical terms to UMLS

Hebrew medical text mixes Hebrew terms, English terms and many spellings of English terms in Hebrew letters. We link all of these to concepts in the Unified Medical Language System (UMLS), whose terms are mostly in English.

* **MDTEL** (Medical Deep Transliteration Entity Linking) learns to transliterate UMLS terms into Hebrew, then finds and filters candidate terms in the text. It was tested on the diabetes, multiple sclerosis and depression communities of Camoni, an Israeli online health community.
  [Paper](https://doi.org/10.1093/jamia/ocaa150) (JAMIA 2020) · [Code and data](https://github.com/yonatanbitton/mdtel)
* **Cross-lingual linking with UMLS dictionary fine-tuning** extends this approach with multilingual language models. It can be adapted to other languages, and improves on earlier results for both Hebrew and English.
  [Paper](https://aclanthology.org/2022.findings-acl.266/) (Findings of ACL 2022) · [Code](https://github.com/rinagalperin/biomedical_nel)
* **Morphological analyzer for medical Hebrew** adds a medical lexicon to our [Hebrew morphological disambiguator]({{ "/hebrew/" | relative_url }}#morphology).
  [Description]({{ "/archive/nlpproj/medmorph.html" | relative_url }}) (package available on request)

### Redundancy in patient records

Clinicians often copy text from earlier notes into new ones. We measured redundancy of about 30% in a large collection of patient records, and showed that it harms text mining methods such as topic modeling.

* **Measuring and reducing redundancy.** Removing redundant notes with a fingerprinting algorithm gives significantly better text mining results.
  [Paper](https://doi.org/10.1186/1471-2105-14-10) (BMC Bioinformatics 2013) · [Code](https://sourceforge.net/projects/corpusredundanc/)
* **Red-LDA** is a topic model that takes redundancy into account, so no text has to be removed.
  [Paper](https://doi.org/10.1371/journal.pone.0087555) (PLOS ONE 2014) · [Code](https://sourceforge.net/projects/redlda/)

### Classifying patient notes

* **Assigning ICD diagnosis codes.** HA-GRU, a hierarchical attention model, assigns multiple codes to a discharge summary and shows which sentences support each code.
  [Paper](https://arxiv.org/abs/1709.09587) (AAAI 2018 Workshops) · [Model code](https://github.com/talbaumel/MIMIC) (without the preprocessing step)
* **Selecting patients for a study from Hebrew records.** This work measures how words missing from the lexicon affect the selection.
  [Paper](https://aclanthology.org/W13-1915/) (BioNLP 2013)
* **Medical Hebrew Machine Learning Suite** extracts features from annotated Hebrew notes and trains classifiers. The online annotation service it used for the first step is no longer running.
  [Description]({{ "/archive/nlpproj/medicalclassification.html" | relative_url }}) · [Package]({{ "/archive/nlpproj/fs/classifyMedical.zip" | relative_url }}) · [Example data]({{ "/archive/nlpproj/fs/classificationExample.zip" | relative_url }})

### Parsing biomedical text

* **EasyFirst for the biomedical domain** is a fast dependency parser with a model trained on the Genia Treebank.
  [Paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC3540535/) (AMIA 2012) · [Description]({{ "/archive/nlpproj/easymed.html" | relative_url }}) · [Package](https://github.com/bgunlp/bgunlp.github.io/releases/download/archive-packages/sdparser_medical.zip) (169 MB)
* **Adapting a parser to a new domain** by learning which classes of words tend to go together. This paper received the Google Best Paper Award.
  [Paper](https://aclanthology.org/W12-3308/) (ACL 2012 Student Research Workshop)

### Health information for patients and clinicians

* **Online physician advice.** A comparison of websites in the US, Canada, the UK and Israel where physicians answer questions from the public.
  [Paper](https://doi.org/10.1371/journal.pone.0059963) (PLOS ONE 2013)
* **CSI-OMIM** searches the clinical descriptions of genetic syndromes in the OMIM database, and finds similar syndromes.
  [Paper](https://doi.org/10.1186/1471-2105-12-65) (BMC Bioinformatics 2011)
* **Query-chain focused summarization** answers a sequence of related health questions, such as those of a patient learning about asthma. The dataset includes summaries written by medical students.
  [Paper](https://aclanthology.org/P14-1086/) (ACL 2014) · [Dataset]({{ "/archive/nlpproj/QCFS/dataset.html" | relative_url }})

### People

* Michael Elhadad, Ben-Gurion University
* Noémie Elhadad, Columbia University
* Raphael Cohen, PhD 2012
* Students and co-authors: Iddo Aviram, Eitan Bachmat, Tal Baumel, Ohad Birk, Yonatan Bitton, Rina Galperin, Avitan Gefen, Yoav Goldberg, Jumana Nassour-Kassis, Tamar Schifter, Shachar Schnapp

### Publications

* Rina Galperin, Shachar Schnapp, Michael Elhadad. [Cross-Lingual UMLS Named Entity Linking using UMLS Dictionary Fine-Tuning](https://aclanthology.org/2022.findings-acl.266/). *Findings of ACL 2022*, pp. 3380–3390.
* Yonatan Bitton, Raphael Cohen, Tamar Schifter, Eitan Bachmat, Michael Elhadad, Noémie Elhadad. [Cross-lingual Unified Medical Language System Entity Linking in Online Health Communities](https://doi.org/10.1093/jamia/ocaa150). *Journal of the American Medical Informatics Association* 27(10), pp. 1585–1592, 2020.
* Tal Baumel, Jumana Nassour-Kassis, Raphael Cohen, Michael Elhadad, Noémie Elhadad. [Multi-Label Classification of Patient Notes: Case Study on ICD Code Assignment](https://arxiv.org/abs/1709.09587). *AAAI 2018 Workshops*, pp. 409–416.
* Tal Baumel, Raphael Cohen, Michael Elhadad. [Query-Chain Focused Summarization](https://aclanthology.org/P14-1086/). *ACL 2014*, pp. 913–922.
* Raphael Cohen, Iddo Aviram, Michael Elhadad, Noémie Elhadad. [Redundancy-Aware Topic Modeling for Patient Record Notes](https://doi.org/10.1371/journal.pone.0087555). *PLOS ONE* 9(2), e87555, 2014.
* Raphael Cohen, Michael Elhadad. [Effect of Out Of Vocabulary Terms on Inferring Eligibility Criteria for a Retrospective Study in Hebrew EHR](https://aclanthology.org/W13-1915/). *BioNLP Workshop 2013*, pp. 116–119.
* Raphael Cohen, Michael Elhadad, Ohad Birk. [Analysis of Free Online Physician Advice Services](https://doi.org/10.1371/journal.pone.0059963). *PLOS ONE* 8(3), e59963, 2013.
* Raphael Cohen, Michael Elhadad, Noémie Elhadad. [Redundancy in Electronic Health Record Corpora: Analysis, Impact on Text Mining Performance and Mitigation Strategies](https://doi.org/10.1186/1471-2105-14-10). *BMC Bioinformatics* 14:10, 2013.
* Raphael Cohen, Michael Elhadad. [Syntactic Dependency Parsers for Biomedical-NLP](https://pmc.ncbi.nlm.nih.gov/articles/PMC3540535/). *AMIA Annual Symposium 2012*, pp. 121–128.
* Raphael Cohen, Yoav Goldberg, Michael Elhadad. [Domain Adaptation of a Dependency Parser with a Class-Class Selectional Preference Model](https://aclanthology.org/W12-3308/). *ACL 2012 Student Research Workshop*, pp. 43–48.
* Raphael Cohen, Avitan Gefen, Michael Elhadad, Ohad S. Birk. [CSI-OMIM: Clinical Synopsis Search in OMIM](https://doi.org/10.1186/1471-2105-12-65). *BMC Bioinformatics* 12:65, 2011.

### Theses

* Shachar Narouz. [Multi-Stage Text-to-SQL Pipeline for EHR Data]({{ "/theses/shachar-narouz-msc-2026.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2026.
* Stas Rodov. [Semantic Parsing for Text-to-SQL with Temporal Semantics via Intermediary Language]({{ "/theses/stas-rodov-msc-2026.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2026.
* Rina Galperin. [Cross-Lingual UMLS Named Entity Linking]({{ "/theses/rina-galperin-msc-2021.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2021.
* Yonatan Bitton. [Natural Language Processing in Healthcare]({{ "/theses/yonatan-bitton-msc-2020.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2020.
* Raphael Cohen. [Towards Understanding of Medical Hebrew]({{ "/archive/nlpproj/pub/RaphaelCohenThesis.pdf" | relative_url }}). PhD thesis, Ben-Gurion University, 2012.
* Iddo Aviram. [Effective Topics Models for Query Retrieval Task and Redundant Corpora]({{ "/archive/nlpproj/pub/iddo.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2012.

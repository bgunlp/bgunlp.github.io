---
layout: default
title: Text Summarization
permalink: /summarization/
---
## Text Summarization

**We study how to summarize one or more documents, how to answer a user's questions with a summary, and how to evaluate the result.**

### Query-focused summarization

* **Query-chain focused summarization** answers a sequence of related questions, giving new information at each step. The dataset covers consumer health topics.
  [Paper](https://aclanthology.org/P14-1086/) (ACL 2014) · [Dataset and code]({{ "/archive/nlpproj/QCFS/dataset.html" | relative_url }}) · [Tal Baumel's MSc thesis]({{ "/archive/nlpproj/pub/Tal_Msc.pdf" | relative_url }}) (2014)
* **Query-focused abstractive summarization** with neural models.
  [Paper](https://arxiv.org/abs/1801.07704) (arXiv 2018) · [Tal Baumel's PhD thesis]({{ "/archive/nlpproj/pub/tal-phd.pdf" | relative_url }}) (2018)
* **Topic concentration** in query-focused summarization datasets.
  [Paper](https://doi.org/10.1609/aaai.v30i1.10323) (AAAI 2016)

### Evaluation

* **Question answering as an evaluation metric** for summaries.
  [Paper](https://aclanthology.org/N19-1395/) (NAACL 2019) · [Matan Eyal's MSc thesis]({{ "/archive/nlpproj/pub/matan-msc.pdf" | relative_url }}) (2018)
* **Evaluating sentence embeddings** with summary annotations.
  [Paper](https://aclanthology.org/W16-2526/) (RepEval 2016)

### Lexical chains and multi-document summarization

* **Lexical chains** find the main topics of a text from its related words.
  [Paper](https://aclanthology.org/W97-0703/) (1997) · [Dataset and results]({{ "/archive/summary-test.html" | relative_url }}) · [Regina Barzilay's MSc thesis]({{ "/archive/barzilay.pdf" | relative_url }}) (1997)
* **Information fusion** combines what several documents say about the same event.
  [Paper](https://aclanthology.org/P99-1071/) (ACL 1999)

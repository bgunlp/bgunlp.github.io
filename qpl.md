---
layout: default
title: "QPL: Query Plan Language"
permalink: /qpl/
---
## QPL: Query Plan Language

**QPL is a modular query language designed as an easier target than SQL for text-to-SQL parsing.** A QPL program breaks a complex query into a sequence of simple numbered steps. Every step is itself a valid, executable query, so a plan can be read, checked and run one step at a time.

[Paper](https://aclanthology.org/2023.findings-emnlp.910/) · [Code](https://github.com/bgunlp/qpl) · [Dataset](https://huggingface.co/datasets/bgunlp/spider-qpl) · [Model](https://huggingface.co/bgunlp/flan-t5-xl-spider-qpl-lora-20231221)

### Example

*Show the stadium name and the number of concerts in each stadium.*

In QPL:

```
#1 = Scan Table [ concert ] Output [ Stadium_ID ]
#2 = Scan Table [ stadium ] Output [ Name , Stadium_ID ]
#3 = Join [ #1 , #2 ]
     Predicate [ #1.Stadium_ID = #2.Stadium_ID ]
     Output [ #1.Stadium_ID , #2.Name ]
#4 = Aggregate [ #3 ] GroupBy [ Stadium_ID ]
     Output [ Name , countstar AS Count_Star ]
```

In SQL:

```sql
SELECT T2.name, count(*) AS Count_Star
FROM concert_singer.concert AS T1
JOIN concert_singer.stadium AS T2
  ON T1.stadium_id = T2.stadium_id
GROUP BY T2.name, T1.stadium_id
```

### How it works

SQL queries are converted to QPL automatically, using the execution plans produced by the Microsoft SQL Server query optimizer. QPL programs are then translated to SQL Common Table Expressions (CTEs) so that they run on a standard database. We check that the results match those of the original queries.

The language has nine operators:

| Operator | Description |
|---|---|
| Scan | Read all rows in a table, with an optional filter |
| Aggregate | Group a stream of tuples by a grouping criterion |
| Filter | Remove tuples that do not match a predicate |
| Sort | Sort a stream |
| TopSort | Select the top-K tuples by a sorting expression |
| Join | Join two streams on a condition |
| Except | Set difference between two streams |
| Intersect | Set intersection between two streams |
| Union | Set union between two streams |

### Results

Execution accuracy on the Spider development set, with Flan-T5-XL fine-tuned to produce either QPL or SQL (rich schema encoding: column types, keys and values):

| Difficulty | Question → QPL | Question → SQL |
|---|---|---|
| Easy | **93.5%** | 91.5% |
| Medium | **89.0%** | 88.3% |
| Hard | **74.7%** | 69.5% |
| Extra hard | **65.1%** | 63.9% |
| Overall | **83.8%** | 82.0% |

QPL also appears easier to check. In a small experiment with four software engineers, participants correctly judged whether a complex query matched its question in 67% of cases with QPL, against 34% with SQL (p < 0.06).

### Resources

* [Spider-QPL dataset](https://huggingface.co/datasets/bgunlp/spider-qpl): the Spider questions with SQL, QPL and CTE versions (6,555 training and 1,034 validation examples).
* [Fine-tuned Flan-T5-XL](https://huggingface.co/bgunlp/flan-t5-xl-spider-qpl-lora-20231221): LoRA adapter for text-to-QPL.
* [Code repository](https://github.com/bgunlp/qpl), including:
  * [database creation](https://github.com/bgunlp/qpl/tree/main/database_creation): Spider databases for SQL Server
  * [dataset creation](https://github.com/bgunlp/qpl/tree/main/dataset_creation): SQL-to-QPL conversion and validation
  * [fine-tuning](https://github.com/bgunlp/qpl/tree/main/finetuning) and [inference](https://github.com/bgunlp/qpl/tree/main/inference)
  * [QPL parser](https://github.com/bgunlp/qpl/tree/main/qpl-parser): incremental parser for constrained decoding
  * [QPL checker](https://github.com/bgunlp/qpl/tree/main/run_qpl): web interface for running QPL programs

### Publications

* Ben Eyal, Moran Mahabi, Ophir Haroche, Amir Bachar, Michael Elhadad. [Semantic Decomposition of Question and SQL for Text-to-SQL Parsing](https://aclanthology.org/2023.findings-emnlp.910/). *Findings of EMNLP 2023*.
* Ben Eyal, Amir Bachar, Ophir Haroche, Michael Elhadad. [Semantic Parsing for Complex Data Retrieval: Targeting Query Plans vs. SQL for No-Code Access to Relational Databases](https://arxiv.org/abs/2312.14798). arXiv, 2023.
* Ben Eyal. [Text-to-SQL Parsing: Using Execution Plans as an Intermediate Language](https://beneyal.com/assets/docs/PhD_Thesis.pdf). PhD thesis, Ben-Gurion University, 2024.
* Amir Bachar. [Text-To-SQL Parsing with an Ensemble of Intermediate Target Languages]({{ "/theses/amir-bachar-msc-2024.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2024.
* Moran Mahabi. [Text-to-SQL with Semantic Decomposition and Recursive Composition]({{ "/theses/moran-mahabi-msc-2024.pdf" | relative_url }}). MSc thesis, The Open University of Israel, 2024.
* Stas Rodov. [Semantic Parsing for Text-to-SQL with Temporal Semantics via Intermediary Language]({{ "/theses/stas-rodov-msc-2026.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2026.
* Eden Afouri. [Reinforcement Learning for Schema-Grounded Question Decomposition in Text-to-SQL]({{ "/theses/eden-afouri-msc-2026.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2026.
* Shachar Narouz. [Multi-Stage Text-to-SQL Pipeline for EHR Data]({{ "/theses/shachar-narouz-msc-2026.pdf" | relative_url }}). MSc thesis, Ben-Gurion University, 2026.

### Citation

```
@inproceedings{eyal-etal-2023-semantic,
  title     = "Semantic Decomposition of Question and {SQL}
               for Text-to-{SQL} Parsing",
  author    = "Eyal, Ben and Mahabi, Moran and Haroche, Ophir
               and Bachar, Amir and Elhadad, Michael",
  booktitle = "Findings of the Association for Computational
               Linguistics: EMNLP 2023",
  month     = dec,
  year      = "2023",
  address   = "Singapore",
  publisher = "Association for Computational Linguistics",
  url       = "https://aclanthology.org/2023.findings-emnlp.910",
  doi       = "10.18653/v1/2023.findings-emnlp.910",
  pages     = "13629--13645"
}
```

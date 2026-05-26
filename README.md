# CV-lect

Chrome extension for easily finding the the best pre-tailored resume for a given role.

## High-Level Architecture Summary

- Uses <all_urls> for matching, running some lightweight REGEX/keyword matching on each render to determine if it is a job description.
- Google drive for storage (maximum privacy while also always free). Both full documents and embeddings can be saved here for fastest matching.
- Resume matching logic: There will be two independent scoring mechanisms run against job postings, which will be combined in the final reccomendation. First, there will be an embedded score (semantic), which will run embeddings on documents when uploaded/synced. Next, TF-IDF scores will be computed for keywords, being indexed when uploaded and best for catching exact keyword matches. The best resume will be chosen with a combined score, likely defaulted to (embedded * .6) + (tfidf * .4), although can be configured.

**Runtime Flow**:
```
Page loads
  → content.js checks allowedSites (chrome.storage.sync)
  → if no match: exit
  → if match: run job detection pipeline
      → Schema.org → DOM heuristics → (optional AI)
      → if job posting confirmed:
          → fetch embeddings.json + tfidf.json from Drive
          → generate embeddings for job posting text
          → compute embedding score (cosine similarity)
          → compute TF-IDF score (keyword overlap)
          → compute combined weighted score
          → surface results in popup UI
```
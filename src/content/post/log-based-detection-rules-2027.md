+++
date = "15 Oct 2026"
draft = false
title = "Evolution of Log-Based Detection Rules"
author = "David Evans"
categories = ["papers"]
tags = ["detection rules", "security", "Sigma", "Splunk", "Minjun Long", "David Evans"]
+++

Minjun (Elena) Long's paper on [_Evolution of Log-Based Detection Rules in Public Repositories_](https://elena6918.github.io/assets/pdf/SP_Rules_2027.pdf) will be presented at the [48th IEEE Symposium on Security and Privacy](https://sp2027.ieee-security.org/cfpapers.html), May 17–20, 2027, Montr&eacute;al, Canada.

<div style="margin-left: 2.5em;">

Minjun Long and David Evans. <a href="https://arxiv.org/abs/2605.05383"><em>Evolution of Log-Based Detection Rules in Public Repositories</em></a>. In <a href="https://sp2027.ieee-security.org/cfpapers.html">48th IEEE Symposium on Security and Privacy</a> (Montréal 2027). [<a href="https://arxiv.org/abs/2605.05383">arXiv</a>]
 [[PDF](https://elena6918.github.io/assets/pdf/SP_Rules_2027.pdf)]
[[Code](https://github.com/Elena6918/Evolution-of-Log-Based-Detection-Rules)]
</div>

We present the first longitudinal analysis of detection rule evolution across two widely used repositories: the community-driven Sigma project and the curated Splunk Security Content (SSC). To compare rule versions based on detection logic rather than surface syntax, we introduce a predicate graph intermediate representation that canonicalizes the logical structure of a rule, together with a tree alignment procedure for analyzing changes across revisions. 


<div class="row" style="text-align: center;">
  <div class="column small-12">
    <a href="/images/ruleexplorer/alignment-example.pdf">
      <img src="/images/ruleexplorer/alignment-example.png" alt="Predicate graph alignment example from Evolution of Log-Based Detection Rules" style="display: block; width: 98%; height: auto; margin: 0 auto 2.5rem;">
    </a>
  </div>
</div>

We apply this method to 6,859 rule histories from Sigma and SSC and find that roughly 56% of rules undergo at least one revision on detection logic.  Across rule lifetimes, evolution is predominantly non-monotonic, with over half of rules both adding and removing clauses over time.  Combining structural analysis with LLM-based inference and human validation of operational intent shows that roughly a quarter to a third of rules alternate between expanding coverage and reducing false positives, rather than converging toward a stable form. Our analysis reveals that detection rule evolution in public repositories reflects ongoing operational trade-offs rather than steady convergence. 

Our study raises questions about why rules change the way they do and argues for research towards better processes for devising and deploying security rules.

Explore rules using the interactive [Detection Rule Explorer](https://elena6918.github.io/rule-explorer/).

<div class="row" style="text-align: center;">
  <div class="column small-12">
    <a href="https://elena6918.github.io/rule-explorer/">
      <img src="/images/ruleexplorer/rule-explorer-screenshot.png" alt="Detection Rule Explorer interface" style="display: block; width: 85%; height: auto; margin: 0 auto 2.5rem;">
    </a>
  </div>

[Detection Rule Explorer](https://elena6918.github.io/rule-explorer/)

</div>


export const githubProjects = [
  {
    "name": "MED-Q-DPO",
    "repo": "MED-Q-DPO",
    "url": "https://github.com/PSU-NLP-Intelligent-Systems-Lab/MED-Q-DPO",
    "private": true,
    "stack": "Python · FLAN-T5-XL · Llama 3.2 3B Instruct · SFT · DPO · GRPO · PPO",
    "problem": "Comparative evaluation of supervised fine-tuning and alignment methods for medical question summarization, assessing intent preservation, factual consistency, and conciseness across MeQSum, HealthCareMagic, and iCliniq.",
    "work": "The lab research compares supervised fine-tuning (SFT), direct preference optimization (DPO), group-relative policy optimization (GRPO), and proximal policy optimization (PPO). Four-arm PPO studies compare pretrained, SFT, PPO from pretrained weights, and PPO from SFT. Evaluation includes independent Qwen3-32B judging, blinded MedGemma tooling, reward sensitivity checks, checkpoint export/reload diagnostics, paired bootstrap analysis, and exact-output audits.",
    "result": "The README reports substantial automated-reward gains from SFT over pretrained baselines in the completed full PPO studies. The clearest stable post-SFT PPO improvement was Llama on iCliniq: mean reward +0.0280, paired 95% interval [0.0127, 0.0440], with a six-comparison-adjusted interval [0.0073, 0.0500]. Additional DPO, GRPO, and PPO effects were small or dataset dependent; the recovered SFT/DPO/GRPO study did not establish consistent improvement over its SFT-labelled baseline.",
    "scope": "T5 post-SFT PPO selected epoch zero in both full studies, so all 2,200 final summaries matched SFT. A separate diagnostic confirmed active PPO updates and 48 matching fresh-reload checks, but did not establish reliable overall quality improvement. Automated rewards and model-judge ratings are not clinical correctness probabilities; single-seed results and incomplete historical artifacts limit generalization. Repository access is restricted.",
    "details": [
      "Full PPO studies: MeQSum 640 training / 160 validation / 200 test questions; external evaluation on 1,000 HealthCareMagic and 1,000 iCliniq questions.",
      "Reward design evaluates intent preservation, hallucination avoidance, and conciseness. Equal-mean rewards (-1 to +1) and hierarchical rewards (-3 to +3) use different scales and should not be pooled.",
      "Paired analysis uses 100,000 question-level bootstrap repetitions, Bonferroni reward intervals, and Holm-adjusted component tests. Intervals concern fixed checkpoints, not variation across training seeds."
    ]
  },
  {
    "name": "Budget-aware LLM routing",
    "repo": "budget-aware-llm-routing",
    "stack": "Python · Qwen3-1.7B · Qwen3-8B · GSM8K",
    "problem": "Evaluation of budget-aware routing between small and large language models on GSM8K, examining answer accuracy, escalation decisions, and computational cost.",
    "work": "Compares confidence thresholds, pacing, LinUCB, trained scorers, sampling consistency, temperature signals, and published routing rules. Settings were selected on 500 validation questions, followed by a frozen evaluation on 1,319 GSM8K test questions.",
    "result": "README-reported test accuracy: 91.6% for threshold + pacing with consistency and temperature signals, versus 82.5% for the small model alone. Sampling consistency achieved AUROC 0.88 for identifying incorrect answers.",
    "scope": "That 91.6% configuration used 10.2 TFLOPs per question, exceeding the large-model-only baseline of 6.30; it does not demonstrate compute savings."
  },
  {
    "name": "Adaptive Study Planner",
    "repo": "Adaptive-Study-Planner-RL",
    "stack": "Python · NumPy · Q-learning · SARSA · Expected SARSA · Double Q-learning",
    "problem": "Comparative evaluation of reinforcement-learning methods for study scheduling in a simulated environment that models learning, forgetting, fatigue, and time constraints.",
    "work": "Compares four reinforcement-learning methods with random actions, fixed schedules, a threshold heuristic, and an approximate numerical planning reference. Includes validation tuning, held-out evaluation, sensitivity experiments, and ten main training seeds.",
    "result": "The README reports Expected SARSA reaching 89.77% of numerical-reference objective return, with population-average burnout of 0.11% in held-out simulations.",
    "scope": "The threshold heuristic outperformed all four learners. Reference return is not exam accuracy. Simulator findings do not establish effectiveness for real students."
  },
  {
    "name": "Distributed Resource Marketplace",
    "repo": "Distributed-Resource-Marketplace",
    "category": "Distributed Systems",
    "stack": "Python · TCP sockets · SQLite · TLS",
    "date": "Spring 2026",
    "problem": "A Python coordinator-worker prototype comparing Round Robin, Least Loaded, legacy marketplace bidding, and normalized marketplace bidding under normal, high, and burst workloads.",
    "work": "Implemented capacity-aware scheduling with CPU, memory, and execution-slot reservations; bounded retries; SQLite-backed task deduplication; a live telemetry dashboard; and paired, seeded benchmark tooling.",
    "readme": "Readme.md",
    "details": [
      "Workers allocate and touch memory, then hash 1 MiB blocks for fixed, seeded CPU work. Central queueing and resource reservations apply consistently across all four policies.",
      "Normalized bidding combines remaining-resource ratios, weighted costs, slot load, and a bounded network term. Paired experiments compare it with the legacy bidding formula using matching seeds.",
      "SQLite records task identities before execution and caches results. Lost submission replies are retried on the same worker; unconfirmed accepted work is recorded as unknown rather than reassigned.",
      "Remote operation supports bearer-token authentication and TLS with hostname verification. The loopback dashboard reports worker health, reservations, queue length, throughput, and latency."
    ],
    "result": "The README reports 29 passing tests, including loopback TLS, process termination, and HTTP endpoints. A 36-run smoke benchmark completed 216 tasks with zero failed or unknown outcomes. Normalized-minus-legacy mean latency changed by -21.44 ms (normal), +16.56 ms (high), and +16.06 ms (burst); throughput changed by +0.098, -0.245, and +0.340 tasks/s respectively.",
    "scope": "Small local benchmarks provide mixed evidence, not a general performance improvement claim. Network costs and CPU budgets are scheduling models rather than network shaping or CPU-speed emulation. Cross-machine operation, coordinator restart recovery, and task cancellation remain unverified or unimplemented; unknown outcomes are not canceled tasks."
  },
  {
    "name": "AI Research Paper Summarizer",
    "repo": "Research-Paper-Summarizer",
    "category": "AI & Research",
    "stack": "Python · BART · Streamlit · PyPDF2",
    "date": "Fall 2025",
    "problem": "A Streamlit research-paper summarization application that extracts PDF text in memory and recursively summarizes token-bounded chunks with facebook/bart-large-cnn.",
    "work": "Implemented in-memory PDF processing, recursive BART summarization, downloadable summaries, input validation, CLI inference, and optional fine-tuning with user-supplied JSONL data.",
    "readme": "README.md",
    "details": [
      "PDF extraction runs in memory without temporary upload files. Validation rejects empty, encrypted, malformed, and oversized inputs; uploads are capped at 10 MB and extraction at 100 pages.",
      "Recursive, token-bounded chunking supports documents beyond the model input limit. Scanned PDFs require external OCR.",
      "The Streamlit interface displays and downloads summaries; CLI inference processes text files. Training accepts JSONL text/summary pairs supplied by the user.",
      "Paper text is not sent to a remote inference API or persisted by the app. Initial model downloads contact Hugging Face; session retention and host logging remain infrastructure considerations."
    ],
    "result": "The README reports 11 passing unit tests in the project-local environment. The application includes PDF validation and summarization workflows, with documented setup, manual acceptance checks, and a deployment plan.",
    "scope": "Real-model inference, training, and end-to-end summarization have not been executed in the documented validation. Full runtime dependency installation and pip check remain unverified. Public deployment has not occurred; concurrency controls, an authenticated HTTPS proxy, and operational validation remain deployment work."
  },
  {
    "name": "Student Management System",
    "id": "student-management-system",
    "category": "Full Stack",
    "stack": "Angular · Java MVC · Oracle SQL",
    "date": "Spring 2022",
    "problem": "A full-stack web application for managing university personnel records, with official email login and user messaging."
  }
];


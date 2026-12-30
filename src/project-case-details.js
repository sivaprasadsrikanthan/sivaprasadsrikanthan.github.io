export const projectCaseDetails = {
  "Distributed-Resource-Marketplace": {
    "problem": "A Python coordinator-worker prototype comparing Round Robin, Least Loaded, legacy marketplace bidding, and normalized marketplace bidding under normal, high, and burst workloads.",
    "work": "Implemented capacity-aware scheduling with CPU, memory, and execution-slot reservations; bounded retries; SQLite-backed task deduplication; a live telemetry dashboard; and paired, seeded benchmark tooling.",
    "details": [
      "Workers allocate and touch memory, then hash 1 MiB blocks for fixed, seeded CPU work. Central queueing and resource reservations apply consistently across all four policies.",
      "Normalized bidding combines remaining-resource ratios, weighted costs, slot load, and a bounded network term. Paired experiments compare it with the legacy bidding formula using matching seeds.",
      "SQLite records task identities before execution and caches results. Lost submission replies are retried on the same worker; unconfirmed accepted work is recorded as unknown rather than reassigned.",
      "Remote operation supports bearer-token authentication and TLS with hostname verification. The loopback dashboard reports worker health, reservations, queue length, throughput, and latency."
    ],
    "result": "The README reports 29 passing tests, including loopback TLS, process termination, and HTTP endpoints. A 36-run smoke benchmark completed 216 tasks with zero failed or unknown outcomes. Normalized-minus-legacy mean latency changed by -21.44 ms (normal), +16.56 ms (high), and +16.06 ms (burst); throughput changed by +0.098, -0.245, and +0.340 tasks/s respectively.",
    "scope": "Small local benchmarks provide mixed evidence, not a general performance improvement claim. Network costs and CPU budgets are scheduling models rather than network shaping or CPU-speed emulation. Cross-machine operation, coordinator restart recovery, and task cancellation remain unverified or unimplemented; unknown outcomes are not canceled tasks."
  },
  "Research-Paper-Summarizer": {
    "problem": "A Streamlit research-paper summarization application that extracts PDF text in memory and recursively summarizes token-bounded chunks with facebook/bart-large-cnn.",
    "work": "Implemented in-memory PDF processing, recursive BART summarization, downloadable summaries, input validation, CLI inference, and optional fine-tuning with user-supplied JSONL data.",
    "details": [
      "PDF extraction runs in memory without temporary upload files. Validation rejects empty, encrypted, malformed, and oversized inputs; uploads are capped at 10 MB and extraction at 100 pages.",
      "Recursive, token-bounded chunking supports documents beyond the model input limit. Scanned PDFs require external OCR.",
      "The Streamlit interface displays and downloads summaries; CLI inference processes text files. Training accepts JSONL text/summary pairs supplied by the user.",
      "Paper text is not sent to a remote inference API or persisted by the app. Initial model downloads contact Hugging Face; session retention and host logging remain infrastructure considerations."
    ],
    "result": "The README reports 11 passing unit tests in the project-local environment. The application includes PDF validation and summarization workflows, with documented setup, manual acceptance checks, and a deployment plan.",
    "scope": "Real-model inference, training, and end-to-end summarization have not been executed in the documented validation. Full runtime dependency installation and pip check remain unverified. Public deployment has not occurred; concurrency controls, an authenticated HTTPS proxy, and operational validation remain deployment work."
  },
  "student-management-system": {
    "work": "The application combines Angular, Java MVC, and Oracle SQL to support university personnel record management, official email login, and user messaging.",
    "details": [
      "University personnel record management.",
      "Official email login.",
      "User messaging."
    ],
    "result": "Implemented three core capabilities: personnel record management, official email login, and user messaging.",
    "scope": "Academic project completed in Spring 2022. The case study reflects the implementation described in the resume and project summary.",
    "problem": "A full-stack university personnel management application built with Angular, Java MVC, and Oracle SQL, supporting personnel records, official email login, and user messaging."
  },
  "MED-Q-DPO": {
    "problem": "A comparative study of supervised fine-tuning and alignment methods for medical question summarization, evaluating intent preservation, factual consistency, and conciseness across MeQSum, HealthCareMagic, and iCliniq."
  },
  "budget-aware-llm-routing": {
    "problem": "An empirical evaluation of routing strategies between small and large language models on GSM8K, examining answer accuracy, escalation decisions, and computational cost under changing call budgets.",
    "work": "The evaluation compares confidence thresholds, pacing, LinUCB, trained scorers, sampling consistency, temperature signals, and published routing rules. Configuration selection used 500 validation questions, followed by a frozen evaluation on 1,319 GSM8K test questions."
  },
  "Adaptive-Study-Planner-RL": {
    "problem": "A simulation-based evaluation of reinforcement-learning methods for study scheduling, accounting for learning, forgetting, fatigue, and time constraints.",
    "work": "Four reinforcement-learning methods are evaluated against random actions, fixed schedules, a threshold heuristic, and an approximate numerical planning reference. The experimental workflow includes validation tuning, held-out evaluation, sensitivity analysis, and ten main training seeds."
  }
};


export const projectCaseDetails = {
  "Distributed-Resource-Marketplace": {
    "details": [
      "Coordinator polls separate worker processes over localhost TCP sockets and records scheduling metrics.",
      "Workloads simulate normal, high, and burst demand across workers with different CPU, memory, and network characteristics.",
      "Marketplace bids combine available CPU and memory, network costs, and active-task load; the lowest bid determines placement."
    ],
    "result": "The prototype provides a coordinator-worker execution workflow, an experiment runner covering the three scheduling strategies and workload types, and plotting utilities for recorded summary metrics.",
    "scope": "Developed as a distributed systems / Advanced OS prototype, with workers running as separate processes on localhost. The repository documents the simulation and comparison workflow but does not report numerical performance results.",
    "problem": "A distributed scheduling prototype that coordinates heterogeneous workers over TCP sockets and compares Round Robin, Least Loaded, and auction-based task allocation."
  },
  "Research-Paper-Summarizer": {
    "details": [
      "PyPDF2 extracts text from uploaded research-paper PDFs before cleaning and chunking.",
      "facebook/bart-large-cnn summarizes each chunk, then summarizes the combined chunk summaries.",
      "Streamlit provides interactive PDF uploads; CLI inference and an optional custom-data fine-tuning script support alternative workflows."
    ],
    "result": "The application supports PDF upload and summarization through Streamlit, command-line inference for text files, and optional BART fine-tuning on custom scientific summarization data.",
    "scope": "Documented limitations include hallucination, truncation, and PDF parsing noise. The README proposes ROUGE reporting and held-out human evaluation, without reporting evaluation scores.",
    "problem": "A research-paper summarization application combining PDF text extraction, hierarchical BART inference, and a Streamlit interface to process documents beyond the model input limit."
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

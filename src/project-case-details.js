export const projectCaseDetails = {
  "Distributed-Resource-Marketplace": {
    "details": [
      "Coordinator polls separate worker processes over localhost TCP sockets and records scheduling metrics.",
      "Workloads simulate normal, high, and burst demand across workers with different CPU, memory, and network characteristics.",
      "Marketplace bids combine available CPU and memory, network costs, and active-task load; the lowest bid determines placement."
    ],
    "result": "Implemented a working scheduling prototype with an experiment runner for all three strategies and workload types, plus plotting utilities for the recorded summary metrics.",
    "scope": "Distributed systems / Advanced OS prototype. Workers run as separate processes on localhost; the README documents the simulation and comparison workflow rather than numerical performance results."
  },
  "Research-Paper-Summarizer": {
    "details": [
      "PyPDF2 extracts text from uploaded research-paper PDFs before cleaning and chunking.",
      "facebook/bart-large-cnn summarizes each chunk, then summarizes the combined chunk summaries.",
      "Streamlit provides interactive PDF uploads; CLI inference and an optional custom-data fine-tuning script support alternative workflows."
    ],
    "result": "Implemented a PDF-to-summary workflow with an interactive web interface, command-line inference, and an optional BART training script.",
    "scope": "The README identifies hallucination, truncation, and PDF parsing noise as limitations. ROUGE reporting and held-out human evaluation are described as evaluation tasks, without published scores."
  },
  "student-management-system": {
    "work": "Built a full-stack application using Angular, Java MVC, and Oracle SQL to manage university personnel records.",
    "details": [
      "University personnel record management.",
      "Official email login.",
      "User messaging."
    ],
    "result": "Delivered personnel record management, official email login, and user messaging in the full-stack web application.",
    "scope": "Academic project completed in Spring 2022. Project details are drawn from the supplied resume and project description."
  }
};

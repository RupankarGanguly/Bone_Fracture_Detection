# 🦴 MedVision 3D

## AI-Assisted X-Ray Analysis & 3D Skeletal Reconstruction

MedVision 3D is an AI-assisted medical imaging platform that combines **X-ray analysis, clinical intelligence, spatial mapping, 3D skeletal reconstruction, and a doctor-in-the-loop examination workflow**.

The system consists of an administrative backend for managing patient cases, an authentication system for administrators and doctors, a database for storing employees and pending cases, and an AI engine that analyzes X-rays through two parallel pipelines.

---

# 🏗️ Complete System Architecture

The following architecture represents the **entire MedVision 3D system**, combining the frontend, backend, database, authentication, patient workflow, and AI pipelines into a single architecture.

```mermaid
graph TD

    %% =========================
    %% USERS
    %% =========================

    A[Admin]
    B[Doctor]

    %% =========================
    %% FRONTEND
    %% =========================

    A --> C[Admin Frontend]
    B --> D[Doctor Frontend]

    %% =========================
    %% BACKEND
    %% =========================

    C --> E[Backend API]
    D --> E

    E --> F[Authentication & Authorization]
    E --> G[Patient Case Management]
    E --> H[AI Analysis Service]

    %% =========================
    %% DATABASE
    %% =========================

    F --> I[(MySQL Database)]
    G --> I

    I --> J[Employees Table]
    I --> K[Pending Patient Cases]

    %% =========================
    %% EMPLOYEES
    %% =========================

    J --> J1[emp_id]
    J --> J2[name]
    J --> J3[role]
    J --> J4[hashed password]

    %% =========================
    %% PATIENT CASE
    %% =========================

    K --> K1[patient_name]
    K --> K2[unique_id]
    K --> K3[X-Ray Image]
    K --> K4[case status]

    %% =========================
    %% AI SYSTEM
    %% =========================

    H --> L[CNN Feature Extraction & Localization]

    L --> M[Clinical Intelligence Pipeline]
    L --> N[Spatial Geometry Pipeline]

    %% =========================
    %% CLINICAL PIPELINE
    %% =========================

    M --> O[LLM Semantic Parsing]
    O --> P[Automated Clinical Report]

    %% =========================
    %% SPATIAL PIPELINE
    %% =========================

    N --> Q[Coordinate Extraction]
    Q --> R[Structured JSON Schema]
    R --> S[3D Rig Transformation Mapper]
    S --> T[3D Skeletal Reconstruction]

    %% =========================
    %% RESULTS
    %% =========================

    P --> U[Synchronized Doctor Interface]
    T --> U

    %% =========================
    %% DOCTOR DECISION
    %% =========================

    U --> V[Doctor Examines Case]
    V --> W[Done Button]

    W --> E

    E --> X[Remove / Complete Case]
    X --> I

    %% =========================
    %% STYLING
    %% =========================

    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#9cf,stroke:#333,stroke-width:2px
    style E fill:#bbf,stroke:#333,stroke-width:2px
    style I fill:#ffd966,stroke:#333,stroke-width:2px
    style L fill:#bfb,stroke:#333,stroke-width:2px
    style P fill:#bfb,stroke:#333,stroke-width:2px
    style T fill:#bfb,stroke:#333,stroke-width:2px
    style U fill:#ff9,stroke:#333,stroke-width:2px

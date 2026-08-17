# 🦴 MedVision 3D: Dual-Pipeline X-Ray Analysis & Reconstruction

An advanced medical imaging framework that processes 2D radiographs through a CNN frontend, splitting into parallel asynchronous pipelines for automated clinical reporting and deterministic 3D skeletal mapping.

---

## 🏗️ System Architecture

The pipeline decouples heavy spatial rendering from clinical text generation, ensuring fault isolation and optimized performance.

```mermaid
graph TD
    A[2D X-Ray Input] --> B[CNN Feature Extraction & Localization]
    B --> C[Branch A: Clinical Path]
    B --> D[Branch B: Spatial Path]

    subgraph Branch A: Clinical Intelligence
        C --> E[LLM Semantic Parsing]
        E --> F[Automated Diagnosis Report]
    end

    subgraph Branch B: Spatial Geometry
        D --> G[Coordinate Extraction]
        G --> H[Structured JSON Schema]
        H --> I[3D Rig Transformation Mapper]
    end

    F --> J[Synchronized Frontend UI]
    I --> J

    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#bbf,stroke:#333,stroke-width:2px
    style F fill:#bfb,stroke:#333,stroke-width:2px
    style I fill:#bfb,stroke:#333,stroke-width:2px
    style J fill:#ff9,stroke:#333,stroke-width:2px

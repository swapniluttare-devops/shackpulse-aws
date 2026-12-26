# ShackPulse — Production-Grade DevOps Project on AWS

An end-to-end, production-style cloud deployment of **ShackPulse** (a full-stack Project Tracker) built on **AWS**, **Amazon EKS**, **Terraform**, and **GitHub Actions** with isolated `dev` and `prod` environments, automated security scanning, and gated production releases.

---

## Architecture Overview

```text
Developer Push (main)
        │
        ▼
GitHub Actions CI/CD
  ├── 1. CI & Security   → Node.js Unit Tests + Trivy Vulnerability Scan
  ├── 2. Build & Push    → Docker Build → Amazon ECR (API & Web)
  ├── 3. Deploy DEV      → Amazon EKS (dev namespace) + Live Smoke Test
  └── 4. Deploy PROD     → Manual Approval Gate → Amazon EKS (prod namespace)
                                  │
                                  ▼
GoDaddy DNS → AWS Route 53 → AWS Load Balancer → NGINX Ingress Controller
                                  │
                    ┌─────────────┴─────────────┐
                    ▼                           ▼
         dev.swap1771.xyz                  swap1771.xyz
          (dev namespace)                (prod namespace)
        Web Pods → API Pods            Web Pods → API Pods
                    │                           │
                    └─────────────┬─────────────┘
                                  ▼
                 Amazon RDS (PostgreSQL) + AWS Secrets Manager

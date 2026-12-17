---
layout: default
title: Resume — Yasuo Nonaka
description: AI / full-stack engineer at The Asahi Shimbun, Tokyo — English resume.
---
<!-- Jekyll: front matter によりページとしてビルドされる。言語リンクは GitHub 表示でも効くよう絶対 URL -->
<!-- div 内は Kramdown が Markdown 解釈しないため HTML でリンク -->
<!-- 英語版は 2 ページに収める就職用。案件ごとの詳しい表は日本語版（README.md）に残す -->
<div class="web-only">
  <p>English | <a href="https://nonakayasuo.github.io/nonakayasuo/">日本語</a></p>
</div>

# Yasuo Nonaka

**AI / Full-stack Engineer** · Tokyo, Japan  
[nonakayasuo.com](https://nonakayasuo.com) · [LinkedIn](https://www.linkedin.com/in/yasuo-nonaka/) · [GitHub](https://github.com/nonakayasuo)

## Summary

Full-stack engineer with 8+ years of experience in Python and TypeScript, now building products in the in-house, AI-native Service Development Department of The Asahi Shimbun Company.

As Tech Lead on an AI SaaS product for large manufacturers, I designed and built a hybrid RAG system (vector search, graph search over a domain ontology, and multi-agent workflows with LangGraph and MCP) and took it from PoC toward production. I have also led a portfolio of 12+ DX initiatives as a PM.

I hold an M.A. in Business Administration and will start the MOT program at Institute of Science Tokyo in April 2027, where I plan to study how climate misinformation spreads on social media using computational social science.

## Skills

| Area | Technologies |
| --- | --- |
| **Languages** | Python, TypeScript, Dart, PHP, Ruby |
| **AI / LLM** | LangChain, LangGraph, LangSmith, MCP, Agent Skills, OpenAI API, Azure OpenAI, Amazon Bedrock, pgvector, Claude Code, Cursor |
| **Frontend** | Next.js, React, Vue.js, Nuxt, Angular, Flutter, Tailwind CSS |
| **Backend / data** | FastAPI, Flask, Node.js, Laravel, Ruby on Rails, REST, GraphQL, gRPC, PostgreSQL, MySQL, DynamoDB |
| **Cloud / DevOps** | AWS (ECS Fargate, Lambda, Aurora, S3, CDK, Glue, Athena, EMR), Google Cloud (Cloud Run, GKE), Terraform, Docker, GitHub Actions, Datadog, Sentry |

## Experience

### The Asahi Shimbun Company — Software Engineer, Service Development Department (Jul 2026 – present)

- Full-stack work on the CMS platform used by the company and its partner media (Next.js, Go with gRPC, legacy PHP), plus AWS infrastructure and release duty, in an in-house team of about 29 engineers; about 650 pull requests in the first six months
- Migrated the recruiting site to a headless CMS with Next.js: data migration, editor extensions, accessibility fixes (alt text for 383 images, every finding from the site owner’s audits resolved), and support for an external security assessment
- Moved CI from long-lived AWS keys to OIDC (17 workflows) and automated weekly EOL checks; built shared Claude Code skills for the team and a Claude API Slack bot that passed internal AI and security reviews

### Adixie Inc. — Tech Lead / Project Manager (Mar 2025 – Jun 2026)

**AI SaaS for large manufacturers** — Tech Lead, team of 12

- Designed the RAG architecture end to end: PDF ingestion, embedding, and search on FastAPI and PostgreSQL (pgvector)
- Built hybrid search combining vector search, graph search over a domain ontology, and a LangGraph multi-agent setup (domain routing, coordination, reflection) for questions a single agent could not answer
- Implemented the core Next.js UI on my own: chat with AI agents and visualization of search results
- Set up a continuous prompt-improvement loop, evaluated against real client workflows and terminology

**DX portfolio for a major homebuilder** — PM, Jan – Jun 2026

- Ran 12+ DX initiatives from planning and MVP development to KPI-based before/after evaluation and executive decisions, and helped prioritize those with projected annual impact from tens of millions to billions of yen
- Introduced an operating model: a cap on concurrent initiatives, monthly portfolio reviews, weekly focus reviews, and templates

**Internal business platform** — PM, team of 10, Sep 2025 – Jun 2026

- Designed a monorepo platform on AWS (ECS Fargate, Aurora Serverless v2 with scale-to-zero, Lambda), managed with Terraform, that integrates master data, attendance, billing, and payroll APIs
- Automated dev and prod deployments, including database migrations, with GitHub Actions. Built MCP servers and Agent Skills so AI agents can work across departments; documented specifications and APIs with Docusaurus

### Freelance — Full-stack Engineer (Oct 2021 – Feb 2025)

- **Mobile app for a used-car dealer** (2024–2025): Flutter iOS app and new AWS infrastructure (CDK, CloudFormation) for migrated APIs, in a Scrum team
- **1-on-1 meeting web app** (2024, team of 10): Angular and Tailwind CSS frontend, FastAPI backend, Ruby on Rails legacy maintenance; monitoring with CloudWatch and Sentry
- **AI assistant for sales teams** (2024): took a Next.js and LangChain app from PoC to production; extracted financial metrics from EDINET (XBRL) filings
- **Manufacturing web app** (2023–2024, team of 12): Nuxt 3 and Pinia; migrated a legacy UI to React; Hasura and GraphQL; Sentry and Datadog
- **Travel web app** (2021–2022): real-time chat (Vue.js, Laravel, Pusher) and CI/CD on AWS

### IDH Inc. — Software Engineer (Mar 2019 – Sep 2021)

- Built and operated a Python data platform on AWS (Glue, EMR, Athena, Batch, Lambda) that processes large-scale game telemetry
- Delivered two AI PoCs: a money-laundering audit app (Vue.js, Flask) and a speech recognition and captioning app (FastAPI)
- Built a React and Gatsby mobile web frontend on GKE, tested with Jest and TestCafe

### TecoTec Inc. / FUJISOFT Inc. — Engineer (Jun 2018 – Feb 2019)

- Automated performance reports for a consumer investment app (Python, pandas, AWS Lambda); VBA tooling for a credit-management project

## Personal projects

- **[research-desk](https://github.com/nonakayasuo/research-desk)** — Open-source (MIT) research inbox: collects papers (OpenAlex, arXiv), keeps a library, and maps how they connect
- **[NewsLingua](https://newslingua.net/)** — News reader for learning 6+ languages, with AI explanations of words in context
- **[yurudoku](https://github.com/nonakayasuo/yurudoku)** — Open-source (MIT) browser extension that makes newsletters easier to read; checked against WCAG 2.2 AA in CI

## Education, certifications, and languages

- **Institute of Science Tokyo** — Master of Technology and Innovation Management (MOT), starting Apr 2027
- **Ritsumeikan University** — M.A. in Business Administration, 2016 – 2018
- **Ritsumeikan Asia Pacific University (APU)** — BBA, College of International Management, 2013 – 2016
- CMA® (Chartered Member Analyst, SAAJ); Bookkeeping Level 2 (JCCI)
- Japanese (native), English (working proficiency), Chinese (elementary, studying)

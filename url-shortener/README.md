# URL Shortening Service – Technical Design

## Overview

The proposed solution provides functionality to:

- Generate short URLs from long URLs.
- Redirect users from short URLs to their original destinations.
- Preview the original URL without redirecting.
- Support expected traffic of approximately one million hits per day, with peak traffic of 50 requests per second.

## Proposed Technology Stack

| Component | Technology |
|---|---|
| Backend | Java 21 |
| Framework | Spring Boot 3 |
| Database | PostgreSQL |
| Cache | Redis |
| Application Hosting | AWS ECS with Fargate |
| Load Balancing | AWS Application Load Balancer |
| Monitoring | AWS CloudWatch |
| Container Registry | AWS ECR |

## Architecture Overview

The proposed architecture uses two stateless Spring Boot application instances behind an AWS Application Load Balancer.

PostgreSQL provides persistent storage for URL mappings, while Redis caches frequently accessed mappings to improve lookup performance.

The application uses database-generated numeric IDs and Base62 encoding to generate short URL codes.

See `url_shortener_high_level_block_design.png` for the high-level architecture diagram.

## Project Files

| File | Description |
|---|---|
| `1-requirements-and-architecture.md` | Covers functional and non-functional requirements, assumptions, and the proposed high-level system architecture. |
| `2-applications-and-database-design.md` | Covers application structure, API design, design patterns, database schema, and short-code generation using Base62. |
| `3-scalability-and-operations.md` | Covers load balancing, horizontal scaling, availability, AWS infrastructure, estimated costs, monitoring, and security considerations. |

## Design Document Sections

1. Requirements and Assumptions
2. High-Level Architecture
3. Application Design
4. Database Design
5. Short-Code Generation Algorithm
6. Scaling, Load Balancing and Availability
7. Infrastructure, Cost Estimation and Monitoring

## Notes

This submission focuses on the proposed architecture, technology choices, scalability, availability and operational considerations.

Implementation details and infrastructure sizing can be refined based on confirmed business requirements and expected production workload.
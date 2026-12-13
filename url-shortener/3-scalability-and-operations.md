# 6. Scaling, Load Balancing and Availability

## 6.1 Traffic Expectations

The system is expected to handle approximately one million hits per day, equivalent to around 12 requests per second on average, with peak traffic of 50 requests per second.

The architecture will be designed to handle peak traffic while allowing additional capacity as demand increases.

## 6.2 Load Balancing and Application Availability

An AWS Application Load Balancer (ALB) will distribute incoming requests across two or more Spring Boot application instances.

The ALB will perform health checks and route traffic only to healthy instances. If an application instance becomes unavailable, traffic will be directed to the remaining healthy instances.

Each instance should ideally be capable of handling the expected peak workload independently.

## 6.3 Horizontal Scaling

The application will run as stateless containers using AWS ECS with Fargate. Additional instances can be added when traffic increases, with auto scaling configured based on resource utilisation and request load.

Since URL mappings are stored in shared external data stores rather than local application memory, any healthy instance can process incoming requests.

## 6.4 Caching and Database Availability

Redis will cache frequently accessed URL mappings to reduce database lookups. The application will use a cache-aside approach: check Redis first, retrieve from PostgreSQL on a cache miss, and then populate the cache.

If Redis becomes unavailable, the application will fall back to PostgreSQL.

PostgreSQL will be hosted on AWS RDS with Multi-AZ deployment to support database availability and automatic failover. Regular backups and monitoring will also be configured.

---

# 7. Infrastructure, Cost Estimation and Operational Considerations

## 7.1 AWS Infrastructure

The proposed solution will use the following AWS services:

- **ECS with Fargate:** Runs the Spring Boot application containers.
- **Application Load Balancer:** Distributes requests across healthy application instances.
- **Amazon RDS PostgreSQL:** Provides persistent storage for URL mappings, with Multi-AZ deployment for availability.
- **Amazon ElastiCache Redis:** Provides caching for frequently accessed URL mappings.
- **Amazon ECR:** Stores application Docker images.
- **Amazon CloudWatch:** Provides monitoring, logging and operational alerts.

## 7.2 Estimated Monthly Costs

Based on a small production deployment in the AWS London region (`eu-west-2`), the estimated monthly cost is approximately **£175–£320**.

This estimate assumes two continuously running application instances, managed PostgreSQL with Multi-AZ deployment, a small Redis cache, basic monitoring and networking.

Actual costs will depend on resource sizing, storage, traffic, backups and data transfer. AWS Pricing Calculator should be used to produce a final estimate before deployment.

## 7.3 Monitoring and Security

CloudWatch will monitor application health, request failures, response times, CPU and memory utilisation, database connections and cache performance.

Security measures will include HTTPS, URL validation, rate limiting, secure storage of database credentials and restricted network access to internal services.

## 7.4 Assumptions and Open Questions

The following points should be confirmed with the client:

- Does the expected one million daily hits include all requests or only redirects?
- Should repeated submissions of the same long URL return an existing short URL?
- Should short URLs expire?
- Are click analytics or custom aliases required?
- What availability and recovery targets are expected?

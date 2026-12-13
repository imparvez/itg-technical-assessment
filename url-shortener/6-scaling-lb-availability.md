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
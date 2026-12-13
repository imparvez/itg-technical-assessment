# 2. High Level Architecture

The proposed solution follows a serverless, horizontal scalable application architecture using Java 21 and Spring boot.

The application will be deployed as 2 or more identical instances behind AWS Load Balancer (ALB). The load balancer will distribute incoming requests across healthy instances and perform a health checks to detect unavailable instances.

The application layer will communicate between 2 data stores:
- PostgreSQL: The primary persistent data store for URL, mapping, short codes and unique identifiers
- Redis: An in-memory caching layer used to store frequently accessed URL mappings and reduce repeated database lookups.

Component Responsibilities:
- Client: Initiating URL shortening, redirection and preview requests.
- Application load Balancer: Distributes incoming traffic and routes requests to healthy application instances.
- Sprint boot application: Handle HTTP requests, validation, short code generation and URL mapping operations.
- Redis: Provides fast access to frequently requested URL mappings.
- PostgreSQL: Maintains the persistent URL mapping records and ensures short code uniqueness.

The application instances will remain stateless, with persistent data managed externally by PostgreSQL and redis. This allows requests to be handled by any healthy application instance and support horizontal scaling.

If Redis becomes unavailable, the application will fall back to PostgreSQL for URL lookups. PostgreSQL will remain the source of truth for all URL mappings.
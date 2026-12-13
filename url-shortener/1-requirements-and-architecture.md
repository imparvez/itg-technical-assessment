# 1. Requirements and Assumptions:

### 1.1 Functional Requirements
After reading the requirements, the proposed URL shortening service will provide the following functionality.
- URL shortening: Accepts a long URL and generate a unique short url with the short code no longer than 6 characters
- URL redirection: Redirect users to the original URL when they access shorten url.
- URL preview: Display the original URL without redirecting when a `+` is added/appended to the shorten url.
- Unique code generation: Ensure that every generated short code is unique.

### 1.2 Non Functional Requirements
- Performance: Provide fast URL lookups and redirection.
- Scalability: Supports approximately 1 million requests per day, with a peak traffic of 50 requests per seconds.
- Availability: Maintain service availability in the event of an individual application interface failure.
- Data integrity: Prevent duplicate short codes and ensure reliable URL mappings.
- Security: Validate submitted URLs and protect the service against malicious or abusive usage.
- Maintainability: Uses a modular architecture with a clear separation of responsibilities.

### 1.3 Assumptions:
As detailed business requirements are not available, the following assumptions have been made:
- Short URLs will not expire by default.
- Submitting an existing long URLs will return its previously generated short URL.
- Custom aliases and detailed click analytics are outside of this initial scope.
- Short URLs will be publicly accessible
- Only valid HTTP/HTTPs URL will be accepted.
- Six character is the preferred maximum short code length. 

### 1.4 Traffic Estimates:
The service is expected to handle 1 million requests per day, equivalent to an average of 12 requests per second, with a peak of 50 requests per second.
For initial capacity planning, 1 million requests is treated as total daily traffic across all supported operations.

---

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


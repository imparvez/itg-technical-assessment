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
# 3. Application Design - Java classes, Sprint Boot structure, APIs and design patterns,

### 3.1 Technology and application structure.

The backend will be developed using Java 21 and Spring boot 3, following an architecture with clear separation of responsibilities.

The proposed application components are:
- `UrlController`: Handles HTTP requests for URL creation, redirection and preview.
- `UrlService`: Contains the core business logic and coordinates URL operations.
- `UrlRepository`: Handles database interactions, including retrieving and persisting URL mappings.
- `Base62CodeGenerator`: Convert unique numeric identifiers into short alphanumeric codes.
- `UrlValidator`: Validates submitted URLs and accepts only HTTP and HTTPS schemes.
- `DTOs`: Define the request and response structure exposed by the APIs.

### 3.2 API Endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/urls` | Creates a shortened URL from a submitted long URL. |
| GET | `/{shortCode}` | Redirects to the original URL using an HTTP 302 response. |
| GET | `/{shortCode}+` | Returns a preview of the original URL without redirecting. |

We will use a POST API to create short URLs because it is the standard way to create new resources. We will also support the ?shorten= format mentioned in the assignment.

### 3.3 Design Patterns

Repository Pattern: Separates database access from business logic. The service layer interacts with the repository rather than executing database queries directly.

Strategy Pattern: Keeps the short-code generation method separate from the main URL service. This allows us to change or add another generation method in the future without changing the main URL-shortening logic. We will initially use Base62.

These patterns support maintainability, testability and future extensibility without introducing unnecessary complexity.
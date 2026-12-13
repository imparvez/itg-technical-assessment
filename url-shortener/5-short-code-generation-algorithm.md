# 5. Short-Code Generation Algorithm

## 5.1 Base62 Encoding

The application will use Base62 encoding to convert database-generated numeric IDs into short URL codes.

Base62 uses 62 characters: `0–9`, `a–z` and `A–Z`.

A six-character code provides approximately 56.8 billion possible combinations (`62^6`), which provides sufficient capacity for the expected workload.

## 5.2 Generation Process

1. The application checks whether the submitted long URL already exists.
2. If it does not exist, the application requests the next unique ID from the PostgreSQL sequence.
3. The application converts this numeric ID into a Base62 string.
4. The application stores the ID, generated short code and original URL in PostgreSQL.
5. The generated short URL is returned to the client.

## 5.3 Uniqueness and Security

PostgreSQL sequences generate unique numeric IDs across application instances. Additionally, a unique constraint on the `short_code` column provides database-level protection against duplicate codes.

Base62 is an encoding mechanism, not encryption. Sequential IDs can result in predictable short codes. If preventing code enumeration becomes a stronger security requirement, randomly generated codes with collision handling can be considered.

For the initial implementation, Base62 provides a simple and efficient approach with sufficient code capacity.
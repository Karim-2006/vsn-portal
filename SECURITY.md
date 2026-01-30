# Security Policy

## Supported Versions

The following versions of the portal system are currently being supported with security updates:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability within this project, please send an e-mail to security@example.com. All security vulnerabilities will be promptly addressed.

## Security Measures

### Authentication & Authorization
- **JWT Tokens**: We use short-lived JWT tokens for authentication.
- **BCrypt**: Password hashing is done using BCrypt with appropriate salt rounds.
- **RBAC**: Role-Based Access Control is enforced on all API endpoints.

### Network Security
- **TLS/SSL**: All communications must be over HTTPS.
- **Security Headers**: We use Helmet to set secure HTTP headers (HSTS, X-Frame-Options, etc.).
- **CORS**: Strict Cross-Origin Resource Sharing policies are in place.

### Input Validation
- **Zod**: All incoming requests are validated using Zod schemas to prevent injection attacks and ensure data integrity.
- **Sanitization**: Inputs are sanitized to prevent XSS.

### Monitoring & Logging
- **Winston**: Structured logging is implemented for audit trails and debugging.
- **Rate Limiting**: API endpoints are rate-limited to prevent abuse and DDoS attacks.

### Container Security
- **Non-root User**: The application runs as a non-root user (`node`) inside the container.
- **Minimal Image**: We use Alpine Linux for a smaller attack surface.

## Maintenance

- **Regular Audits**: We perform regular security audits and dependency updates.
- **Backups**: Database backups are performed daily.

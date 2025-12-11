# Security Guidelines

## Overview

Security is a top priority for UnionApp. This document outlines our security practices, guidelines, and procedures for maintaining the integrity and confidentiality of government budget data.

## 🔒 Security Principles

### 1. Defense in Depth
Multiple layers of security controls to protect against various attack vectors.

### 2. Least Privilege
Users and services have the minimum access necessary to perform their functions.

### 3. Zero Trust
Never trust, always verify - every request is authenticated and authorized.

### 4. Data Minimization
Collect and store only the data necessary for legitimate purposes.

## 🛡️ Application Security

### Authentication

#### JWT Implementation
```typescript
// Secure JWT configuration
const jwtConfig = {
  algorithm: 'RS256', // Use RSA with SHA-256
  expiresIn: '15m',   // Short-lived access tokens
  issuer: 'unionapp.gov',
  audience: 'unionapp-api'
};

// Refresh token strategy
const refreshTokenConfig = {
  httpOnly: true,      // Prevent XSS attacks
  secure: true,        // HTTPS only
  sameSite: 'strict',  // CSRF protection
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};
```

#### Password Security
- **Minimum Requirements**: 12 characters, mixed case, numbers, special characters
- **Hashing**: bcrypt with cost factor 12
- **Rate Limiting**: 5 failed attempts = 15-minute lockout
- **Password History**: Prevent reuse of last 12 passwords

### Authorization

#### Role-Based Access Control (RBAC)
```typescript
enum UserRole {
  ADMIN = 'admin',           // Full system access
  ANALYST = 'analyst',       // Budget analysis and reporting
  VIEWER = 'viewer',         // Read-only access
  JURISDICTION_ADMIN = 'jurisdiction_admin' // Jurisdiction-specific admin
}

interface Permission {
  resource: string;
  actions: string[];
  conditions?: Record<string, any>;
}

const rolePermissions: Record<UserRole, Permission[]> = {
  [UserRole.ADMIN]: [
    { resource: '*', actions: ['*'] }
  ],
  [UserRole.ANALYST]: [
    { resource: 'budgets', actions: ['read', 'analyze'] },
    { resource: 'reports', actions: ['create', 'read'] }
  ],
  [UserRole.VIEWER]: [
    { resource: 'budgets', actions: ['read'] }
  ]
};
```

### Data Protection

#### Encryption at Rest
- **Database**: AES-256 encryption for sensitive fields
- **File Storage**: Server-side encryption with customer-managed keys
- **Backups**: Encrypted with separate key management

```sql
-- Encrypted columns example
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  phone_encrypted BYTEA, -- Encrypted phone number
  ssn_encrypted BYTEA    -- Encrypted SSN (if required)
);
```

#### Encryption in Transit
- **TLS 1.3** for all external communications
- **Certificate Pinning** for mobile applications
- **HSTS** headers to enforce HTTPS

### Input Validation

#### API Request Validation
```typescript
import { z } from 'zod';

const BudgetCreateSchema = z.object({
  jurisdiction: z.string().uuid(),
  year: z.number().int().min(2000).max(2050),
  totalRevenue: z.number().positive(),
  departments: z.array(z.object({
    name: z.string().min(1).max(255),
    budget: z.number().positive()
  }))
});

// Middleware for validation
export const validateRequest = (schema: z.ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      res.status(400).json({ error: 'Invalid request data' });
    }
  };
};
```

#### SQL Injection Prevention
- **Parameterized Queries**: Always use prepared statements
- **ORM Usage**: Leverage Drizzle ORM for query safety
- **Input Sanitization**: Validate and sanitize all inputs

```typescript
// Good - Parameterized query
const budget = await db
  .select()
  .from(budgets)
  .where(eq(budgets.id, budgetId)); // Safe parameter binding

// Avoid - String concatenation
const query = `SELECT * FROM budgets WHERE id = '${budgetId}'`; // Vulnerable
```

## 🔐 Infrastructure Security

### Container Security

#### Docker Best Practices
```dockerfile
# Use distroless images
FROM gcr.io/distroless/nodejs:18

# Run as non-root user
USER 1001

# Copy only necessary files
COPY --chown=1001:1001 package*.json ./
COPY --chown=1001:1001 dist/ ./dist/

# Health check
HEALTHCHECK --interval=30s --timeout=3s \
  CMD node healthcheck.js
```

#### Container Scanning
- **Base Image Scanning**: Regular vulnerability scans
- **Dependency Scanning**: Monitor for known vulnerabilities
- **Runtime Security**: Container runtime protection

### Network Security

#### VPC Configuration
- **Private Subnets**: Database and internal services
- **Public Subnets**: Load balancers only
- **Security Groups**: Restrictive firewall rules
- **NACLs**: Additional network-level protection

#### API Gateway Security
```yaml
# Rate limiting configuration
rate_limiting:
  requests_per_minute: 100
  burst_limit: 20
  
# IP allowlisting for admin endpoints
ip_allowlist:
  - "10.0.0.0/8"    # Internal network
  - "203.0.113.0/24" # Office IP range

# DDoS protection
ddos_protection:
  enabled: true
  threshold: 1000
  block_duration: 3600
```

### Database Security

#### PostgreSQL Hardening
```sql
-- Create application-specific user
CREATE USER unionapp_api WITH PASSWORD 'secure_random_password';

-- Grant minimal permissions
GRANT CONNECT ON DATABASE unionapp TO unionapp_api;
GRANT USAGE ON SCHEMA public TO unionapp_api;
GRANT SELECT, INSERT, UPDATE, DELETE ON budgets TO unionapp_api;

-- Row-level security
ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;

CREATE POLICY budget_access ON budgets
  FOR ALL TO unionapp_api
  USING (jurisdiction_id = current_setting('app.current_jurisdiction')::UUID);
```

#### Data Classification
- **Public**: General budget information
- **Internal**: Detailed financial data
- **Confidential**: Personal information, audit logs
- **Restricted**: System credentials, encryption keys

## 🔍 Monitoring & Incident Response

### Security Monitoring

#### Log Management
```typescript
// Structured security logging
const securityLogger = winston.createLogger({
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ 
      filename: 'security.log',
      level: 'warn'
    })
  ]
});

// Log security events
const logSecurityEvent = (event: SecurityEvent) => {
  securityLogger.warn({
    type: 'security_event',
    event: event.type,
    user: event.userId,
    ip: event.ipAddress,
    timestamp: event.timestamp,
    details: event.details
  });
};
```

#### Alerting Rules
- **Failed Authentication**: >5 attempts in 5 minutes
- **Privilege Escalation**: Role changes or permission modifications
- **Data Access Anomalies**: Unusual data access patterns
- **System Resource Abuse**: Excessive API calls or resource usage

### Incident Response

#### Response Team
- **Security Lead**: Overall incident coordination
- **Technical Lead**: System analysis and remediation
- **Communications**: Stakeholder notification
- **Legal**: Compliance and regulatory requirements

#### Response Process
1. **Detection**: Automated alerts or manual reporting
2. **Assessment**: Determine severity and scope
3. **Containment**: Isolate affected systems
4. **Investigation**: Root cause analysis
5. **Remediation**: Fix vulnerabilities and restore service
6. **Recovery**: Return to normal operations
7. **Lessons Learned**: Update procedures and controls

## 🚨 Vulnerability Management

### Security Scanning

#### Automated Scanning
```yaml
# GitHub Actions security workflow
name: Security Scan
on: [push, pull_request]

jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Run Snyk Security Scan
        uses: snyk/actions/node@master
        with:
          args: --severity-threshold=high
          
      - name: Run CodeQL Analysis
        uses: github/codeql-action/analyze@v2
        with:
          languages: typescript, javascript
          
      - name: OWASP ZAP Scan
        uses: zaproxy/action-full-scan@v0.4.0
        with:
          target: 'http://localhost:3000'
```

#### Manual Security Reviews
- **Quarterly**: Comprehensive security assessments
- **Feature Reviews**: Security review for new features
- **Third-party Audits**: Annual external security audits

### Patch Management

#### Update Schedule
- **Critical**: Within 24 hours
- **High**: Within 7 days
- **Medium**: Within 30 days
- **Low**: Next scheduled maintenance window

#### Testing Process
1. **Staging Environment**: Test patches in staging
2. **Security Validation**: Verify patch addresses vulnerability
3. **Regression Testing**: Ensure no functionality breaks
4. **Production Deployment**: Gradual rollout with monitoring

## 📋 Compliance & Governance

### Regulatory Compliance

#### Government Data Standards
- **NIST Cybersecurity Framework**: Implementation guidelines
- **FedRAMP**: Cloud security requirements
- **FISMA**: Information security management
- **SOC 2 Type II**: Annual compliance audit

#### Data Protection Regulations
- **CCPA/CPRA**: California privacy requirements
- **GDPR**: EU data protection (if applicable)
- **State Transparency Laws**: Public records compliance

### Security Training

#### Developer Training
- **Secure Coding Practices**: Monthly training sessions
- **OWASP Top 10**: Annual comprehensive review
- **Incident Response**: Quarterly drills
- **Threat Modeling**: Project-specific training

#### Security Awareness
- **Phishing Simulations**: Monthly tests
- **Security Updates**: Quarterly newsletters
- **Policy Reviews**: Annual policy acknowledgment

## 🔧 Security Tools

### Development Tools
- **Static Analysis**: SonarQube, CodeQL
- **Dependency Scanning**: Snyk, Dependabot
- **Secret Scanning**: GitLeaks, TruffleHog
- **Code Review**: Security-focused PR reviews

### Infrastructure Tools
- **Vulnerability Scanning**: Nessus, OpenVAS
- **SIEM**: Splunk, ELK Stack
- **WAF**: CloudFlare, AWS WAF
- **DDoS Protection**: CloudFlare DDoS Protection

## 📞 Security Contacts

### Reporting Security Issues

#### Vulnerability Disclosure
- **Email**: security@unionapp.gov
- **PGP Key**: Available on our security page
- **Response Time**: 24 hours for acknowledgment

#### Bug Bounty Program
- **Scope**: All production systems
- **Rewards**: $100 - $5,000 based on severity
- **Platform**: HackerOne (when available)

### Security Team Contacts
- **Chief Security Officer**: cso@unionapp.gov
- **Security Operations**: secops@unionapp.gov
- **Emergency Hotline**: +1-555-SECURITY

## 📚 Additional Resources

- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [CIS Controls](https://www.cisecurity.org/controls/)
- [Government Cybersecurity Best Practices](https://www.cisa.gov/cybersecurity-best-practices)

---

*This security guide is regularly updated. Last updated: December 2024*
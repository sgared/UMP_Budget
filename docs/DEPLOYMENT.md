# UnionApp Deployment Guide

## Overview

This guide covers deploying UnionApp to production environments. The application supports multiple deployment strategies including Docker containers, Kubernetes, and traditional server deployments.

## 🏗️ Deployment Architecture

### Recommended Production Architecture

```mermaid
graph TB
    CDN[CloudFlare CDN] --> LB[Load Balancer]
    LB --> Web1[Web App 1]
    LB --> Web2[Web App 2]
    LB --> API1[API Server 1]
    LB --> API2[API Server 2]
    
    API1 --> DB[(PostgreSQL Primary)]
    API2 --> DB
    API1 --> Redis[(Redis Cluster)]
    API2 --> Redis
    
    DB --> DBReplica[(PostgreSQL Replica)]
    
    Web1 --> S3[S3 Storage]
    Web2 --> S3
    
    Monitor[Monitoring] --> Web1
    Monitor --> Web2
    Monitor --> API1
    Monitor --> API2
```

## 🐳 Docker Deployment

### Prerequisites

- Docker 20.10+
- Docker Compose 2.0+
- 4GB RAM minimum
- 50GB storage minimum

### Quick Start

1. **Clone and configure**:
   ```bash
   git clone <repository-url>
   cd unionapp
   cp .env.example .env.production
   ```

2. **Update environment variables**:
   ```bash
   # Edit .env.production with production values
   nano .env.production
   ```

3. **Deploy with Docker Compose**:
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

### Production Docker Compose

```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  web:
    build:
      context: .
      dockerfile: apps/web/Dockerfile
      target: production
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - API_URL=http://api:3001
    depends_on:
      - api
    restart: unless-stopped

  api:
    build:
      context: .
      dockerfile: api/Dockerfile
      target: production
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - REDIS_URL=${REDIS_URL}
    depends_on:
      - db
      - redis
    restart: unless-stopped

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=${POSTGRES_DB}
      - POSTGRES_USER=${POSTGRES_USER}
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./docker/postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data
    restart: unless-stopped

  nginx:
    build: ./docker/nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./docker/nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./docker/nginx/ssl:/etc/nginx/ssl
    depends_on:
      - web
      - api
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
```

## ☸️ Kubernetes Deployment

### Prerequisites

- Kubernetes cluster 1.24+
- kubectl configured
- Helm 3.0+ (optional)

### Namespace Setup

```bash
kubectl create namespace unionapp
kubectl config set-context --current --namespace=unionapp
```

### ConfigMaps and Secrets

```bash
# Create configuration
kubectl create configmap unionapp-config \
  --from-env-file=.env.production

# Create secrets
kubectl create secret generic unionapp-secrets \
  --from-literal=database-password="your-password" \
  --from-literal=jwt-secret="your-jwt-secret"
```

### Deployment Manifests

#### Web Application Deployment

```yaml
# k8s/web-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: unionapp-web
  labels:
    app: unionapp-web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: unionapp-web
  template:
    metadata:
      labels:
        app: unionapp-web
    spec:
      containers:
      - name: web
        image: unionapp/web:latest
        ports:
        - containerPort: 3000
        envFrom:
        - configMapRef:
            name: unionapp-config
        resources:
          requests:
            memory: "512Mi"
            cpu: "250m"
          limits:
            memory: "1Gi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 30
        readinessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 10
```

#### API Deployment

```yaml
# k8s/api-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: unionapp-api
  labels:
    app: unionapp-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: unionapp-api
  template:
    metadata:
      labels:
        app: unionapp-api
    spec:
      containers:
      - name: api
        image: unionapp/api:latest
        ports:
        - containerPort: 3001
        envFrom:
        - configMapRef:
            name: unionapp-config
        - secretRef:
            name: unionapp-secrets
        resources:
          requests:
            memory: "1Gi"
            cpu: "500m"
          limits:
            memory: "2Gi"
            cpu: "1000m"
```

### Services and Ingress

```yaml
# k8s/services.yaml
apiVersion: v1
kind: Service
metadata:
  name: unionapp-web-service
spec:
  selector:
    app: unionapp-web
  ports:
  - port: 80
    targetPort: 3000
  type: ClusterIP
---
apiVersion: v1
kind: Service
metadata:
  name: unionapp-api-service
spec:
  selector:
    app: unionapp-api
  ports:
  - port: 80
    targetPort: 3001
  type: ClusterIP
```

```yaml
# k8s/ingress.yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: unionapp-ingress
  annotations:
    kubernetes.io/ingress.class: "nginx"
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
    nginx.ingress.kubernetes.io/rate-limit: "100"
spec:
  tls:
  - hosts:
    - unionapp.gov
    - api.unionapp.gov
    secretName: unionapp-tls
  rules:
  - host: unionapp.gov
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: unionapp-web-service
            port:
              number: 80
  - host: api.unionapp.gov
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: unionapp-api-service
            port:
              number: 80
```

### Deploy to Kubernetes

```bash
# Apply all manifests
kubectl apply -f k8s/

# Monitor deployment
kubectl get pods -w
kubectl get services
kubectl get ingress
```

## 🌐 Cloud Provider Deployments

### AWS Deployment

#### Using AWS ECS

```bash
# Build and push to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 123456789012.dkr.ecr.us-east-1.amazonaws.com

docker build -t unionapp/web .
docker tag unionapp/web:latest 123456789012.dkr.ecr.us-east-1.amazonaws.com/unionapp/web:latest
docker push 123456789012.dkr.ecr.us-east-1.amazonaws.com/unionapp/web:latest
```

#### Using AWS App Runner

```json
{
  "apprunner.yaml": {
    "version": 1.0,
    "runtime": "nodejs16",
    "build": {
      "commands": {
        "pre-build": [
          "echo 'Installing dependencies'",
          "npm install -g pnpm",
          "pnpm install"
        ],
        "build": [
          "echo 'Building application'",
          "pnpm build"
        ]
      }
    },
    "run": {
      "runtime-version": "16",
      "command": "pnpm start",
      "network": {
        "port": "3000",
        "env": "PORT"
      },
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}
```

### Google Cloud Platform

#### Using Google Cloud Run

```bash
# Build and deploy
gcloud builds submit --tag gcr.io/PROJECT-ID/unionapp-web
gcloud run deploy unionapp-web --image gcr.io/PROJECT-ID/unionapp-web --platform managed
```

#### Cloud Run Service Configuration

```yaml
# cloudbuild.yaml
steps:
  - name: 'gcr.io/cloud-builders/docker'
    args: ['build', '-t', 'gcr.io/$PROJECT_ID/unionapp-web', '.']
  - name: 'gcr.io/cloud-builders/docker'
    args: ['push', 'gcr.io/$PROJECT_ID/unionapp-web']
  - name: 'gcr.io/cloud-builders/gcloud'
    args:
    - 'run'
    - 'deploy'
    - 'unionapp-web'
    - '--image'
    - 'gcr.io/$PROJECT_ID/unionapp-web'
    - '--region'
    - 'us-central1'
    - '--platform'
    - 'managed'
    - '--allow-unauthenticated'
```

### Azure Deployment

#### Using Azure Container Instances

```bash
# Create resource group
az group create --name unionapp --location eastus

# Deploy container
az container create \
  --resource-group unionapp \
  --name unionapp-web \
  --image unionapp/web:latest \
  --ports 3000 \
  --environment-variables NODE_ENV=production
```

## 🔧 Environment Configuration

### Production Environment Variables

```bash
# Core application
NODE_ENV=production
PORT=3000

# Database
DATABASE_URL="postgresql://user:password@db-host:5432/unionapp_prod"
DATABASE_SSL=true
DATABASE_POOL_SIZE=20

# Redis
REDIS_URL="redis://redis-host:6379"
REDIS_CLUSTER_ENABLED=true

# Authentication
JWT_SECRET="your-production-jwt-secret-256-bit"
NEXTAUTH_SECRET="your-production-nextauth-secret"
NEXTAUTH_URL="https://unionapp.gov"

# API
API_URL="https://api.unionapp.gov"
API_RATE_LIMIT=1000

# Security
HELMET_CSP_ENABLED=true
CORS_ORIGINS="https://unionapp.gov,https://www.unionapp.gov"
FORCE_HTTPS=true

# Monitoring
SENTRY_DSN="your-sentry-dsn"
NEW_RELIC_LICENSE_KEY="your-new-relic-key"
PROMETHEUS_ENABLED=true

# Analytics
GOOGLE_ANALYTICS_ID="GA-XXXXXXXXX"
MIXPANEL_TOKEN="your-mixpanel-token"

# File Storage
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
S3_BUCKET="unionapp-production"

# Email
SMTP_HOST="smtp.ses.us-east-1.amazonaws.com"
SMTP_PORT=587
SMTP_USER="your-smtp-user"
SMTP_PASS="your-smtp-password"

# Feature Flags
ENABLE_AI_FEATURES=true
ENABLE_REAL_TIME_UPDATES=true
ENABLE_ANALYTICS=true
```

## 📊 Database Setup

### PostgreSQL Production Setup

```sql
-- Create production database
CREATE DATABASE unionapp_prod;

-- Create application user
CREATE USER unionapp_app WITH PASSWORD 'secure-password';

-- Grant permissions
GRANT CONNECT ON DATABASE unionapp_prod TO unionapp_app;
GRANT USAGE ON SCHEMA public TO unionapp_app;
GRANT CREATE ON SCHEMA public TO unionapp_app;

-- Performance tuning
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET work_mem = '4MB';
SELECT pg_reload_conf();
```

### Database Migrations

```bash
# Run production migrations
DATABASE_URL="postgresql://user:pass@host:5432/unionapp_prod" \
  pnpm db:migrate

# Seed initial data
DATABASE_URL="postgresql://user:pass@host:5432/unionapp_prod" \
  pnpm db:seed:production
```

### Backup Strategy

```bash
#!/bin/bash
# backup-script.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"
DB_NAME="unionapp_prod"

# Create backup
pg_dump -h $DB_HOST -U $DB_USER -d $DB_NAME > $BACKUP_DIR/unionapp_$DATE.sql

# Compress backup
gzip $BACKUP_DIR/unionapp_$DATE.sql

# Upload to S3
aws s3 cp $BACKUP_DIR/unionapp_$DATE.sql.gz s3://unionapp-backups/database/

# Cleanup old backups (keep 30 days)
find $BACKUP_DIR -name "unionapp_*.sql.gz" -mtime +30 -delete
```

## 🔍 Monitoring and Logging

### Prometheus Configuration

```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'unionapp-web'
    static_configs:
      - targets: ['web:3000']
    metrics_path: '/metrics'

  - job_name: 'unionapp-api'
    static_configs:
      - targets: ['api:3001']
    metrics_path: '/metrics'
```

### Grafana Dashboard

```json
{
  "dashboard": {
    "title": "UnionApp Production Metrics",
    "panels": [
      {
        "title": "Request Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "rate(http_requests_total[5m])",
            "legendFormat": "{{service}}"
          }
        ]
      },
      {
        "title": "Response Time",
        "type": "graph",
        "targets": [
          {
            "expr": "histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))",
            "legendFormat": "95th percentile"
          }
        ]
      }
    ]
  }
}
```

### Log Aggregation

```yaml
# docker-compose.logging.yml
version: '3.8'

services:
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.5.0
    environment:
      - discovery.type=single-node
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
    ports:
      - "9200:9200"

  kibana:
    image: docker.elastic.co/kibana/kibana:8.5.0
    ports:
      - "5601:5601"
    environment:
      - ELASTICSEARCH_HOSTS=http://elasticsearch:9200

  logstash:
    image: docker.elastic.co/logstash/logstash:8.5.0
    ports:
      - "5000:5000"
    volumes:
      - ./logstash/pipeline:/usr/share/logstash/pipeline
```

## 🚀 CI/CD Pipeline

### GitHub Actions Workflow

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: |
          npm install -g pnpm
          pnpm install
      
      - name: Run tests
        run: |
          pnpm test:unit
          pnpm test:integration
      
      - name: Build application
        run: pnpm build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to production
        run: |
          # Your deployment script here
          ./scripts/deploy/deploy-production.sh
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

## 🔒 Security Checklist

### Pre-deployment Security

- [ ] Environment variables secured
- [ ] Database credentials rotated
- [ ] SSL/TLS certificates installed
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation implemented
- [ ] Security headers configured
- [ ] Dependency vulnerabilities scanned

### Post-deployment Security

- [ ] Security monitoring enabled
- [ ] Backup verification completed
- [ ] Access logs reviewed
- [ ] Performance monitoring active
- [ ] Error tracking configured

## 📈 Performance Optimization

### Application Optimization

```typescript
// Performance monitoring
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${duration}ms`);
  });
  
  next();
});
```

### Database Optimization

```sql
-- Create indexes for common queries
CREATE INDEX CONCURRENTLY idx_budgets_jurisdiction_year ON budgets(jurisdiction_id, fiscal_year);
CREATE INDEX CONCURRENTLY idx_budgets_status ON budgets(status) WHERE status = 'published';

-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM budgets WHERE jurisdiction_id = 'city-indianapolis';
```

### CDN Configuration

```nginx
# CloudFlare page rules
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    add_header Vary "Accept-Encoding";
}
```

## 🆘 Troubleshooting

### Common Issues

#### Application Won't Start
```bash
# Check logs
docker logs unionapp-web
kubectl logs deployment/unionapp-web

# Verify environment variables
env | grep UNIONAPP
```

#### Database Connection Issues
```bash
# Test database connectivity
psql -h db-host -U username -d unionapp_prod -c "SELECT 1;"

# Check connection pool
SELECT * FROM pg_stat_activity WHERE datname = 'unionapp_prod';
```

#### Performance Issues
```bash
# Monitor resource usage
docker stats unionapp-web unionapp-api
kubectl top pods

# Check database performance
SELECT query, mean_time, calls FROM pg_stat_statements ORDER BY mean_time DESC LIMIT 10;
```

## 📞 Support

For deployment support:
- 📧 Email: devops@unionapp.gov
- 💬 Slack: #deployment-support
- 📚 Wiki: Internal deployment wiki
- 🎫 Tickets: Create deployment ticket

---

*This deployment guide is regularly updated. For the latest version, check the documentation repository.*
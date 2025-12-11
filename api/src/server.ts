import Fastify from 'fastify';
import { TypeBoxTypeProvider } from '@fastify/type-provider-typebox';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import jwt from '@fastify/jwt';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { budgetRoutes } from '@/routes/budget';
import { authRoutes } from '@/routes/auth';
import { healthRoutes } from '@/routes/health';
import { jurisdictionRoutes } from '@/routes/jurisdictions';
import { analyticsRoutes } from '@/routes/analytics';

const server = Fastify({
  logger: {
    level: process.env.LOG_LEVEL || 'info',
    ...(process.env.NODE_ENV === 'development' && {
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
        },
      },
    }),
  },
}).withTypeProvider<TypeBoxTypeProvider>();

const start = async () => {
  try {
    // Register security plugins
    await server.register(helmet, {
      contentSecurityPolicy: false,
    });

    await server.register(cors, {
      origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
      credentials: true,
    });

    await server.register(rateLimit, {
      max: 100,
      timeWindow: '1 minute',
    });

    // Register JWT
    await server.register(jwt, {
      secret: process.env.JWT_SECRET || 'super-secret-jwt-secret',
    });

    // Register Swagger
    await server.register(swagger, {
      openapi: {
        info: {
          title: 'UnionApp API',
          description: 'Government budget transparency platform API',
          version: '1.0.0',
        },
        servers: [
          {
            url: `http://localhost:${process.env.PORT || 3001}`,
            description: 'Development server',
          },
        ],
        components: {
          securitySchemes: {
            bearerAuth: {
              type: 'http',
              scheme: 'bearer',
              bearerFormat: 'JWT',
            },
          },
        },
      },
    });

    await server.register(swaggerUi, {
      routePrefix: '/docs',
      uiConfig: {
        docExpansion: 'full',
        deepLinking: false,
      },
      staticCSP: true,
      transformSpecificationClone: true,
    });

    // Register routes
    await server.register(healthRoutes, { prefix: '/health' });
    await server.register(authRoutes, { prefix: '/api/auth' });
    await server.register(budgetRoutes, { prefix: '/api/budgets' });
    await server.register(jurisdictionRoutes, { prefix: '/api/jurisdictions' });
    await server.register(analyticsRoutes, { prefix: '/api/analytics' });

    // Global error handler
    server.setErrorHandler((error, request, reply) => {
      const statusCode = error.statusCode || 500;
      
      server.log.error(error);
      
      reply.status(statusCode).send({
        error: {
          message: error.message,
          statusCode,
          ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
        },
      });
    });

    // Start server
    const port = Number(process.env.PORT) || 3001;
    const host = process.env.HOST || '0.0.0.0';

    await server.listen({ port, host });
    
    server.log.info(`🚀 Server listening on http://${host}:${port}`);
    server.log.info(`📚 API Documentation available at http://${host}:${port}/docs`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGTERM', async () => {
  server.log.info('SIGTERM received, shutting down gracefully');
  await server.close();
});

process.on('SIGINT', async () => {
  server.log.info('SIGINT received, shutting down gracefully');
  await server.close();
});

start();
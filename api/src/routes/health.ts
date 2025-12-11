import { FastifyPluginAsync } from 'fastify';
import { Type } from '@sinclair/typebox';

const healthRoutes: FastifyPluginAsync = async function (fastify) {
  fastify.get('/', {
    schema: {
      description: 'Health check endpoint',
      tags: ['health'],
      response: {
        200: Type.Object({
          status: Type.String(),
          timestamp: Type.String(),
          uptime: Type.Number(),
          version: Type.String(),
        }),
      },
    },
    handler: async () => {
      return {
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        version: process.env.npm_package_version || '1.0.0',
      };
    },
  });

  fastify.get('/ready', {
    schema: {
      description: 'Readiness check endpoint',
      tags: ['health'],
      response: {
        200: Type.Object({
          status: Type.String(),
          checks: Type.Object({
            database: Type.String(),
            redis: Type.String(),
          }),
        }),
      },
    },
    handler: async () => {
      // Add actual health checks here
      return {
        status: 'ready',
        checks: {
          database: 'ok',
          redis: 'ok',
        },
      };
    },
  });
};

export { healthRoutes };
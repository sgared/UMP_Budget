import { FastifyPluginAsync } from 'fastify';
import { Type } from '@sinclair/typebox';

const jurisdictionRoutes: FastifyPluginAsync = async function (fastify) {
  fastify.get('/', {
    schema: {
      description: 'Get all jurisdictions',
      tags: ['jurisdictions'],
      response: {
        200: Type.Array(Type.Object({
          id: Type.String(),
          name: Type.String(),
          type: Type.Union([
            Type.Literal('city'),
            Type.Literal('county'),
            Type.Literal('state'),
            Type.Literal('federal'),
          ]),
          population: Type.Number(),
          website: Type.Optional(Type.String()),
        })),
      },
    },
    handler: async () => {
      // Mock data - replace with actual database query
      return [
        {
          id: '1',
          name: 'City of Indianapolis',
          type: 'city' as const,
          population: 887642,
          website: 'https://www.indy.gov',
        },
        {
          id: '2',
          name: 'Marion County',
          type: 'county' as const,
          population: 964582,
          website: 'https://www.indy.gov/county',
        },
      ];
    },
  });

  fastify.get('/:id', {
    schema: {
      description: 'Get jurisdiction by ID',
      tags: ['jurisdictions'],
      params: Type.Object({
        id: Type.String(),
      }),
      response: {
        200: Type.Object({
          id: Type.String(),
          name: Type.String(),
          type: Type.Union([
            Type.Literal('city'),
            Type.Literal('county'),
            Type.Literal('state'),
            Type.Literal('federal'),
          ]),
          population: Type.Number(),
          website: Type.Optional(Type.String()),
          budgets: Type.Array(Type.Object({
            year: Type.Number(),
            totalRevenue: Type.Number(),
            totalExpenses: Type.Number(),
          })),
        }),
        404: Type.Object({
          error: Type.String(),
        }),
      },
    },
    handler: async (request, reply) => {
      const { id } = request.params as { id: string };

      // Mock data - replace with actual database query
      if (id === '1') {
        return {
          id: '1',
          name: 'City of Indianapolis',
          type: 'city' as const,
          population: 887642,
          website: 'https://www.indy.gov',
          budgets: [
            {
              year: 2024,
              totalRevenue: 1500000000,
              totalExpenses: 1450000000,
            },
            {
              year: 2023,
              totalRevenue: 1400000000,
              totalExpenses: 1380000000,
            },
          ],
        };
      }

      reply.status(404);
      return { error: 'Jurisdiction not found' };
    },
  });
};

export { jurisdictionRoutes };
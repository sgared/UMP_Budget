import { FastifyPluginAsync } from 'fastify';
import { Type } from '@sinclair/typebox';

const budgetRoutes: FastifyPluginAsync = async function (fastify) {
  fastify.get('/', {
    schema: {
      description: 'Get all budgets',
      tags: ['budgets'],
      querystring: Type.Object({
        jurisdiction: Type.Optional(Type.String()),
        year: Type.Optional(Type.Number()),
        page: Type.Optional(Type.Number({ minimum: 1, default: 1 })),
        limit: Type.Optional(Type.Number({ minimum: 1, maximum: 100, default: 20 })),
      }),
      response: {
        200: Type.Object({
          data: Type.Array(Type.Object({
            id: Type.String(),
            jurisdiction: Type.String(),
            year: Type.Number(),
            totalRevenue: Type.Number(),
            totalExpenses: Type.Number(),
            createdAt: Type.String(),
            updatedAt: Type.String(),
          })),
          pagination: Type.Object({
            page: Type.Number(),
            limit: Type.Number(),
            total: Type.Number(),
            pages: Type.Number(),
          }),
        }),
      },
    },
    handler: async (request) => {
      const { jurisdiction, year, page = 1, limit = 20 } = request.query as {
        jurisdiction?: string;
        year?: number;
        page?: number;
        limit?: number;
      };

      // Mock data - replace with actual database queries
      const mockData = [
        {
          id: '1',
          jurisdiction: 'City of Indianapolis',
          year: 2024,
          totalRevenue: 1500000000,
          totalExpenses: 1450000000,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
        },
      ];

      return {
        data: mockData,
        pagination: {
          page,
          limit,
          total: 1,
          pages: 1,
        },
      };
    },
  });

  fastify.get('/:id', {
    schema: {
      description: 'Get budget by ID',
      tags: ['budgets'],
      params: Type.Object({
        id: Type.String(),
      }),
      response: {
        200: Type.Object({
          id: Type.String(),
          jurisdiction: Type.String(),
          year: Type.Number(),
          totalRevenue: Type.Number(),
          totalExpenses: Type.Number(),
          departments: Type.Array(Type.Object({
            name: Type.String(),
            budget: Type.Number(),
          })),
          createdAt: Type.String(),
          updatedAt: Type.String(),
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
          jurisdiction: 'City of Indianapolis',
          year: 2024,
          totalRevenue: 1500000000,
          totalExpenses: 1450000000,
          departments: [
            { name: 'Public Safety', budget: 500000000 },
            { name: 'Infrastructure', budget: 300000000 },
            { name: 'Education', budget: 400000000 },
          ],
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
        };
      }

      reply.status(404);
      return { error: 'Budget not found' };
    },
  });
};

export { budgetRoutes };
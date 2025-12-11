import { FastifyPluginAsync } from 'fastify';
import { Type } from '@sinclair/typebox';

const analyticsRoutes: FastifyPluginAsync = async function (fastify) {
  fastify.get('/trends', {
    schema: {
      description: 'Get budget trends',
      tags: ['analytics'],
      querystring: Type.Object({
        jurisdiction: Type.String(),
        years: Type.Optional(Type.Number({ default: 5 })),
      }),
      response: {
        200: Type.Object({
          jurisdiction: Type.String(),
          trends: Type.Array(Type.Object({
            year: Type.Number(),
            revenue: Type.Number(),
            expenses: Type.Number(),
            growth: Type.Number(),
          })),
        }),
      },
    },
    handler: async (request) => {
      const { jurisdiction, years = 5 } = request.query as {
        jurisdiction: string;
        years?: number;
      };

      // Mock analytics data
      const trends = Array.from({ length: years }, (_, i) => ({
        year: 2024 - i,
        revenue: 1000000000 + (i * 50000000),
        expenses: 980000000 + (i * 48000000),
        growth: Math.random() * 10 - 5, // Random growth between -5% and 5%
      }));

      return {
        jurisdiction,
        trends: trends.reverse(),
      };
    },
  });

  fastify.get('/comparisons', {
    schema: {
      description: 'Compare budgets across jurisdictions',
      tags: ['analytics'],
      querystring: Type.Object({
        jurisdictions: Type.String(), // Comma-separated IDs
        year: Type.Number(),
      }),
      response: {
        200: Type.Object({
          year: Type.Number(),
          comparisons: Type.Array(Type.Object({
            jurisdictionId: Type.String(),
            jurisdictionName: Type.String(),
            totalRevenue: Type.Number(),
            totalExpenses: Type.Number(),
            revenuePerCapita: Type.Number(),
            expensesPerCapita: Type.Number(),
          })),
        }),
      },
    },
    handler: async (request) => {
      const { jurisdictions, year } = request.query as {
        jurisdictions: string;
        year: number;
      };

      const jurisdictionIds = jurisdictions.split(',');

      // Mock comparison data
      const comparisons = jurisdictionIds.map((id, index) => ({
        jurisdictionId: id,
        jurisdictionName: `Jurisdiction ${id}`,
        totalRevenue: 1000000000 + (index * 200000000),
        totalExpenses: 980000000 + (index * 190000000),
        revenuePerCapita: 1200 + (index * 100),
        expensesPerCapita: 1150 + (index * 95),
      }));

      return {
        year,
        comparisons,
      };
    },
  });
};

export { analyticsRoutes };
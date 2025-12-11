import { FastifyPluginAsync } from 'fastify';
import { Type } from '@sinclair/typebox';

const authRoutes: FastifyPluginAsync = async function (fastify) {
  fastify.post('/login', {
    schema: {
      description: 'User authentication',
      tags: ['auth'],
      body: Type.Object({
        email: Type.String({ format: 'email' }),
        password: Type.String({ minLength: 6 }),
      }),
      response: {
        200: Type.Object({
          token: Type.String(),
          user: Type.Object({
            id: Type.String(),
            email: Type.String(),
            name: Type.String(),
          }),
        }),
        401: Type.Object({
          error: Type.String(),
        }),
      },
    },
    handler: async (request, reply) => {
      const { email, password } = request.body as {
        email: string;
        password: string;
      };

      // Add authentication logic here
      if (email === 'admin@example.com' && password === 'password') {
        const token = fastify.jwt.sign({
          id: '1',
          email,
          name: 'Admin User',
        });

        return {
          token,
          user: {
            id: '1',
            email,
            name: 'Admin User',
          },
        };
      }

      reply.status(401);
      return { error: 'Invalid credentials' };
    },
  });

  fastify.post('/logout', {
    schema: {
      description: 'User logout',
      tags: ['auth'],
      security: [{ bearerAuth: [] }],
      response: {
        200: Type.Object({
          message: Type.String(),
        }),
      },
    },
    preHandler: async (request, reply) => {
      try {
        await request.jwtVerify();
      } catch (err) {
        reply.send(err);
      }
    },
    handler: async () => {
      return { message: 'Logged out successfully' };
    },
  });
};

export { authRoutes };
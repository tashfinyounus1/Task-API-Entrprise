import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const definition = {
  openapi: '3.1.0',
  info: {
    title: 'Task API Enterprise',
    version: '1.0.0',
    description: 'Enterprise backend for task/project management'
  },
  servers: [{ url: 'http://localhost:5000' }],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
    }
  }
};

const options = {
  definition,
  apis: ['./src/api/v1/routes/*.js']
};

export const swaggerSpec = swaggerJsdoc(options);
export const swaggerServe = swaggerUi.serve;
export const swaggerSetup = swaggerUi.setup(swaggerSpec);

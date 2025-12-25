const app = require('./app');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const swaggerDocument = YAML.load('./src/swagger/swagger.yaml');

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📘 Swagger UI at http://localhost:${PORT}/swagger`);
});

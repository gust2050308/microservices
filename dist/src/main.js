"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const nestjs_api_reference_1 = require("@scalar/nestjs-api-reference");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const port = process.env.PORT ?? 3001;
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Tasks Service')
        .setDescription('API de tareas con PostgreSQL + Redis')
        .setVersion('1.0')
        .build();
    const nestApp = app;
    const document = swagger_1.SwaggerModule.createDocument(nestApp, config);
    swagger_1.SwaggerModule.setup('api', nestApp, document);
    app.use('/docs', (0, nestjs_api_reference_1.apiReference)({
        content: document,
    }));
    await app.listen(port);
    console.log(`tasks-service escuchando en http://localhost:${port}`);
    console.log(`Scalar docs en http://localhost:${port}/docs`);
    console.log(`OpenAPI JSON en http://localhost:${port}/api-json`);
}
bootstrap();
//# sourceMappingURL=main.js.map
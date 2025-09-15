// src/main.ts
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Swagger setup
  const config = new DocumentBuilder()
    .setTitle('School Payments API')
    .setDescription('API documentation for Transactions & Payments')
    .setVersion('1.0')
    .addBearerAuth() // 🔐 JWT
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(3000);
}

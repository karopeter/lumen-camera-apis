import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const config = app.get(ConfigService);
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true
    }));
    app.enableCors({ origin: config.getOrThrow("FRONTEND_URL") });
    app.enableShutdownHooks();
    await app.listen(config.get("PORT") ?? 3333);
}
await bootstrap();
//# sourceMappingURL=main.js.map
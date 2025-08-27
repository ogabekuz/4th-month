import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpStatus, UnprocessableEntityException, ValidationPipe } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

async function bootstrap() {
	const PORT = Number(process.env.API_PORT) || 3000;
	const app = await NestFactory.create(AppModule);
	await app.get(Sequelize).sync({ alter: true });
	app.setGlobalPrefix('/api');
	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
		}),
	);
	await app.listen(PORT, () => console.log('Server running on port', PORT));
}
bootstrap();

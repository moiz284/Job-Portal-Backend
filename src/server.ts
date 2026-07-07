import { buildApp } from "./app";
import 'dotenv/config';


async function bootstrap() {
  const app = await buildApp();
  const PORT = process.env.PORT ?? 3000;
  console.log(PORT);
  await app.listen(PORT);
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
import { env } from '@/configs';
import { app } from '@/app';
import { isDBConnected } from '@/libs/drizzle';

const PORT = parseInt(env.PORT, 10);

app.listen(PORT, async () => {
  await isDBConnected();
  console.log(`Server is running on port ${PORT}`);
});

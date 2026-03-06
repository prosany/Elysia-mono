import { env } from '@/configs';
import { app } from '@/app';
import { testDBConnection } from '@/libs/drizzle';

const PORT = parseInt(env.PORT, 10);

app.listen(PORT, async () => {
  await testDBConnection(); // check DB before starting
  console.log(`Server is running on port ${PORT}`);
});

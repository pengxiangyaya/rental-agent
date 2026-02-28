import { createApp } from "./app";

const PORT = 8191;

const app = createApp();

app.listen(PORT, () => {
  console.log(`[rental-agent] listening on http://localhost:${PORT}`);
});


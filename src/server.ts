import createApp from "./app";

const app = createApp();
const port = process.env.PORT;

app.listen(port, () => {
  console.log(`🔥 Servindo rodando na porta ${port}...`);
});

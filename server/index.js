import server from "./server.js";
import connectDB from "./config/dbConfig.js";

const PORT = 3001;

server.listen(PORT, () => {
    connectDB()
  console.log(`✅ Servidor escuchando en el puerto ${PORT}`);
});

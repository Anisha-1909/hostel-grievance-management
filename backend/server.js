// imports the app and start the server
const app = require("./app");
const connectDB = require("./db");

const PORT = 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();

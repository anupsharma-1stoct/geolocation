import express, { Request, Response } from "express";
import { connect } from "mongoose";
import restaurantsGeoLocationAPIs from "./APIs/restaurantsAPIs";
import neighborhoodsGeoLocationAPIs from "./APIs/neighborhoodsAPIs";
import parksGeoLocationAPIs from "./APIs/parksAPIs";
import neighborhoodsRestaurantsGeoLocationAPI from "./APIs/restaurantsPLUSneighborhoodsAPIs";

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use("/restaurants", restaurantsGeoLocationAPIs);
  app.use("/neighborhoods", neighborhoodsGeoLocationAPIs);
  app.use("/neighborhoodsRestaurants", neighborhoodsRestaurantsGeoLocationAPI);
  app.use("/parks", parksGeoLocationAPIs);

  const port = 3000;

  // await connect('mongodb://localhost:27017/geographicalLocation').then(() => {
  //     console.log("Successfully connected to MongoDB...");
  // }).catch(err => console.error("Connection error", err));

  await connect(
    "mongodb+srv://admin:admin@learningcluster.inm1n6t.mongodb.net/geographicalLocation?retryWrites=true&w=majority&appName=LearningCluster"
  )
    .then(() => {
      console.log("Successfully connected to MongoDB...");
      app.listen(port, () => {
      console.log(`Listening to port : ${port}`);
  });
    })
    .catch((err) => console.error("Connection error", err));

  
}

startServer();

import express, { Request, Response } from "express";
import { Restaurants } from "../models";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  const allRestaurants = await Restaurants.find();

  console.log("Fetching all restaurants...");

  res.status(200).json({
    status: "Success",
    message: "List of all restaurants :-",
    output: allRestaurants,
  });
});

router.post("/add", async (req: Request, res: Response) => {
  const { name, locationType, lattitude, longitude } = req.body;

  const restaurant: any = await Restaurants.findOne({ name: name });
  console.log("restaurant:-----", restaurant);

  const coordinates = await Restaurants.find({
    "location.coordinates": [lattitude, longitude],
  });

  console.log("coordinates:-----", coordinates);

  if (restaurant) {
    if (
      restaurant.location.coordinates[0] == lattitude &&
      restaurant.location.coordinates[1] == longitude
    ) {
      return res.status(400).json({
        errorMessage:
          "The restaurant is already added at the same location! Please try at another location!",
      });
    } else {
      if (coordinates.length > 0) {
        return res.status(400).json({
          errorMessage:
            "Location already occupied! Please try at another location!",
        });
      } else {
        const newRestaurantDetails = new Restaurants({
          location: {
            type: locationType,
            coordinates: [lattitude, longitude],
          },
          name: name,
        });

        const newRestaurantAdded = await newRestaurantDetails.save();

        if (newRestaurantAdded) {
          return res.status(200).json({
            newRestaurant: newRestaurantAdded,
          });
        } else {
          return res.status(400).json({
            errorMessage: "Failed to add!",
          });
        }
      }
    }
  } else {
    if (coordinates.length > 0) {
      return res.status(400).json({
        errorMessage:
          "Location already occupied! Please try at another location!",
      });
    } else {
      const newRestaurantDetails = new Restaurants({
        location: {
          type: locationType,
          coordinates: [lattitude, longitude],
        },
        name: name,
      });

      const newRestaurantAdded = await newRestaurantDetails.save();

      console.log("newRestaurantAdded:------- ", newRestaurantAdded);

      if (newRestaurantAdded) {
        return res.status(200).json({
          newRestaurant: newRestaurantAdded,
        });
      } else {
        return res.status(400).json({
          errorMessage: "Failed to add!",
        });
      }
    }
  }
});

router.post("/byDistance", async (req: Request, res: Response) => {
  const { lat, long, minDistance, maxDistance } = req.body;

  /*const restaurantsWithinDistance = await Restaurants.find(
        {
            location: {
              $near: {
                $geometry: {
                    type: "Point",
                    coordinates: [lat, long]
                },
                $minDistance: minDistance,
                $maxDistance: maxDistance
            }}
        }
    );*/

  const restaurantsWithinDistance = await Restaurants.find({
    location: {
      $nearSphere: {
        $geometry: {
          type: "Point",
          coordinates: [lat, long],
        },
        $minDistance: minDistance,
        $maxDistance: maxDistance,
      },
    },
  }); // shortest to farthest order in distance

  const restaurantNames = restaurantsWithinDistance.map(
    (restaurant) => restaurant.name
  );

  return res.status(200).json({
    totalRestaurants: restaurantNames.length,
    Restaurants: restaurantNames,
  });
});

router.post("/betweenTwoPlaces", async (req: Request, res: Response) => {
  const { coordinates1, coordinates2 } = req.body;

  const restaurantsbetweenTwoPlaces = await Restaurants.find({
    location: {
      $geoIntersects: {
        $geometry: {
          type: "LineString",
          coordinates: [coordinates1, coordinates2],
        },
      },
    },
  });

  const restaurantNames = restaurantsbetweenTwoPlaces.map(
    (restaurant) => restaurant.name
  );

  return res.status(200).json({
    totalRestaurants: restaurantNames.length,
    Restaurants: restaurantNames,
  });
});

router.post("/underCircularDistance", async (req: Request, res: Response) => {
  const { lat, long, radius } = req.body;

  const restaurantsWithinCircularDistance = await Restaurants.find({
    location: {
      $geoWithin: {
        $centerSphere: [[lat, long], radius / 3963.2],
      },
    },
  });

  const restaurantNames = restaurantsWithinCircularDistance.map(
    (restaurant) => restaurant.name
  );

  return res.status(200).json({
    totalRestaurants: restaurantNames.length,
    Restaurants: restaurantNames,
  });
});

router.post("/underRectangularArea", async (req: Request, res: Response) => {
  const { coordinates1, coordinates2, coordinates3, coordinates4 } = req.body;

  const restaurantsUnderRectangularArea = await Restaurants.find({
    location: {
      $geoWithin: {
        $geometry: {
          type: "Polygon",
          coordinates: [
            [
              coordinates1,
              coordinates2,
              coordinates3,
              coordinates4,
              coordinates1,
            ],
          ],
        },
      },
    },
  });

  const restaurantNames = restaurantsUnderRectangularArea.map(
    (restaurant) => restaurant.name
  );

  return res.status(200).json({
    totalRestaurants: restaurantNames.length,
    Restaurants: restaurantNames,
  });
});

router.post("/underPolygonArea", async (req: Request, res: Response) => {
  const {
    coordinates1,
    coordinates2,
    coordinates3,
    coordinates4,
    coordinates5,
  } = req.body;

  const restaurantsUnderPolygonArea = await Restaurants.find({
    location: {
      $geoWithin: {
        $geometry: {
          type: "Polygon",
          coordinates: [
            [
              coordinates1,
              coordinates2,
              coordinates3,
              coordinates4,
              coordinates5,
              coordinates1,
            ],
          ],
        },
      },
    },
  });

  const restaurantNames = restaurantsUnderPolygonArea.map(
    (restaurant) => restaurant.name
  );

  return res.status(200).json({
    totalRestaurants: restaurantNames.length,
    Restaurants: restaurantNames,
  });
});

export default router;

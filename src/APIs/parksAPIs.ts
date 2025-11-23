import express, { Request, Response } from "express";
import {Parks} from '../models';

const router = express.Router();

router.post('/add', async (req: Request, res: Response) => {
    const {name, category, locationType, lattitude, longitude} = req.body;

    const newPark = new Parks({
        name: name,
        category: category,
        location: {
            type: locationType,
            coordinates: [lattitude, longitude]
        }
    });

    await newPark.save();

    // const restaurantNames = restaurantsWithinDistanceWithDistance.map(restaurant=>restaurant.name);

    return res.status(200).json({
        success: true,
        message: "Park added:-",
        parks: newPark
    });
});

router.get('/list', async (req: Request, res: Response) => {

    const allParks = await Parks.find();

    // const restaurantNames = restaurantsWithinDistanceWithDistance.map(restaurant=>restaurant.name);

    return res.status(200).json({
        success: true,
        message: "Park list:-",
        parks: allParks
    });
});


router.post('/parksWithinDistanceWithDistance', async (req: Request, res: Response) => {
    const {lattitude, longitude, maxDistance} = req.body;
    const parksWithinDistanceWithDistance = await Parks.aggregate([
        {
          $geoNear: {
             near: { 
                 type: "Point", coordinates: [parseFloat(lattitude) , parseFloat(longitude) ] 
             },
             distanceField: "dist.calculated",
             maxDistance: maxDistance * 1000,
             query: { 
                 category: "Parks" 
             },
             includeLocs: "dist.location",
             spherical: true
          }
        }
     ]);

     return res.status(200).json({
        success: true,
        message: "Park found:-",
        parks: parksWithinDistanceWithDistance
    });
    
});


export default router;
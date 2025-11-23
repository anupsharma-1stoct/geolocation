import express, { Request, Response } from "express";
import {Restaurants, Neighborhoods} from '../models';

const router = express.Router();

router.post('/restaurantsInNeighborhoods', async (req: Request, res: Response)=>{

    const {lat, long} = req.body;

    const neighborhood:any = await Neighborhoods.findOne( { geometry: { $geoIntersects: { $geometry: { type: "Point", coordinates: [ lat, long ] } } } } );

    const restaurantsInNeighborhoods = await Restaurants.find( { location: { $geoWithin: { $geometry: neighborhood.geometry } } } );

    const restaurantNames = restaurantsInNeighborhoods.map(restaurant=>restaurant.name);
    

    res.status(200).json({
        status : 'Success',
        totalRestaurants: restaurantNames.length,
        message: "List of all restaurants :-",
        restaurants: restaurantNames,
    });

});


export default router;
import express, { Request, Response } from "express";
import {Neighborhoods} from '../models';

const router = express.Router();

router.get('/', async (req: Request, res: Response)=>{
    const allNeighborhoods = await Neighborhoods.find();

    res.status(200).json({
        status : 'Success',
        message: "List of all restaurants :-",
        output: allNeighborhoods
    });
});

router.post('/currentNeighborhood', async (req: Request, res: Response) => {
    const {lat, long} = req.body;
    const currentNeighborhood = await Neighborhoods.findOne( 
        { 
            geometry: { 
                $geoIntersects: {
                    $geometry: { 
                        type: "Point", coordinates: [ lat, long ] 
                    } 
                } 
            } 
        } 
    );

    res.status(200).json({
        status : 'Success',
        currentNeighborhood: currentNeighborhood
        // restaurants: restaurants,
    });
});

export default router;
import { model, Schema } from 'mongoose';

const restaurantSchema = new Schema({
    location : {
        type: {type: String},
        coordinates : [Number]
    },
    name: String,
    category: String
}); 

restaurantSchema.index({ location: "2dsphere" });


const neighborhoodsSchema = new Schema({
    geometry:{
        type : {type: String},
        coordinates: [Array]
    },
    name: String
});
neighborhoodsSchema.index({ geometry: "2dsphere" })


const parkSchema = new Schema({
    name: String,
    category: String,
    location : {
        type: {type: String},
        coordinates : [Number]
    }
}); 

const Restaurants = model('restaurants', restaurantSchema);
const Neighborhoods = model('neighborhoods', neighborhoodsSchema);
const Parks = model('parks', parkSchema);

export {Restaurants, Neighborhoods, Parks};
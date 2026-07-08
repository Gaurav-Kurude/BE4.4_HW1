const express = require('express');
const { initializeDatabase } = require('./db/db.connect');
const Restaurant = require('./models/restaurant.models');
const app = express();
app.use(express.json());
initializeDatabase();


async function createRestaurant(restaurantData) {
    try{
        const restaurant = new Restaurant(restaurantData);
        const saveRestaurant = await restaurant.save();
        return saveRestaurant;
    } catch (error) {
        console.error('Error creating restaurant', error);
    }
}

app.post("/restaurants", async (req, res) =>{
    try{
        const savedRestaurant = await createRestaurant(req.body);
        res.status(201).json({message: "restaurant added successfully", restaurant: savedRestaurant});

    } catch(error){
        res.status(500).json({error: "Failed to add restaurant"});
    }
})

// get all the Restaurants in database
async function readAllRestaurant(){
    try{
      const allRestaurant = await Restaurant.find();
      return allRestaurant;
    } catch (error){
        throw error
    }
}

app.get("/restaurants", async (req, res) => {
    try {
        const restaurant = await readAllRestaurant();
        if(restaurant.length > 0){
            res.json(restaurant);
        } else {
            res.status(404).json({error: "No restaurants found"});
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch restaurants"});
    }     
});

// get Restaurant by it name
async function readRestaurantByName(restaurantName){
    try{
      const restaurantByName = await Restaurant.findOne({name: restaurantName});
      return restaurantByName;
    } catch (error){
        throw error
    }
} 

app.get("/restaurants/:name", async (req,res) => {
    try {
      const restaurant = await readRestaurantByName(req.params.name);
      if(restaurant){
        res.json(restaurant);
      } else {
        res.status(404).json({error: "Restaurant not found"});
      }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch restaurant"});
    }
})

//  read all restaurants which offers reservations
// async function readRestaurantByReservation(){
//     try{
//       const isReservation = await Restaurant.find({reservationsNeeded: true});
//       console.log(isReservation);
//     } catch (error){
//         throw error
//     }
// }
// readRestaurantByReservation();


// read all restaurants which offers delivery
// async function readRestaurantByDelivery(){
//     try{
//       const isDeliveryAvailable = await Restaurant.find({isDeliveryAvailable: true});
//       console.log(isDeliveryAvailable);
//     } catch (error){
//         throw error
//     }
// }
// readRestaurantByDelivery();


// read a restaurant by phone number
async function readRestaurantByPhoneNumber(restaurantPhoneNumber){
    try{
      const restaurantByPhoneNumber = await Restaurant.findOne({phoneNumber: restaurantPhoneNumber});
      return restaurantByPhoneNumber;
    } catch (error){
        throw error
    }
}

app.get("/restaurants/directory/:phoneNumber", async (req, res) => {
    try {
        const restaurant = await readRestaurantByPhoneNumber(req.params.phoneNumber);
        if(restaurant){
            res.json(restaurant);
        } else {
            res.status(404).json({error: "Restaurant not found"});
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch restaurant"});
    }
});


//  read all restaurants by cuisine ("Italian")
async function restaurantByCuisine(restaurantCuisine){
    try{
      const restaurantByCuisine = await Restaurant.find({cuisine: restaurantCuisine});
      return restaurantByCuisine;
    } catch (error){
        throw error
    }
}

app.get("/restaurants/cuisine/:cuisineName", async (req, res) => {
    try {
        const restaurant = await restaurantByCuisine(req.params.cuisineName);
        if(restaurant.length > 0) {
            res.json(restaurant);
        } else{
            res.json({error: "Restaurant not found"});
        }

    } catch (error) {
        res.status(500).json({error: "failed to fetch restaurant"});
    }
}) ;

// read all restaurants by it's Location
async function readRestaurantByLocation(restaurantLocation){
    try{
      const restaurantByLocation = await Restaurant.find({location: restaurantLocation});
      return restaurantByLocation;
    } catch (error){
        throw error
    }
}

app.get("/restaurants/location/:Location", async (req, res) => {
    try{
      const restaurant = await readRestaurantByLocation(req.params.Location);
      if(restaurant.length > 0) {
          res.json(restaurant);
      } else{
          res.json({error: "Restaurant not found"});
      } 
    } catch (error){
        res.status(500).json({error: "failed to fetch restaurant"});
    }
})

async function deleteRestaurant(restaurantId){
    try{
      const deletedMovie = await Restaurant.findByIdAndDelete(restaurantId);
      return deletedMovie; 
    } catch(error){
        throw error;
    }
}

app.delete("/restaurants/:restaurantId", async (req, res) =>{
    try{
      const deletedRestaurant = await deleteRestaurant(req.params.restaurantId);
      res.status(200).json({message: "restaurant deleted successfully"});
    } catch (error){
        res.status(500).json({error: "Failed to delete restaurant"})
    }
})

async function updateRestaurant(restaurantId, dataToUpdate){
    try{
        const updatedRestaurant = await Restaurant.findByIdAndUpdate(restaurantId, dataToUpdate, {new: true});
        return updatedRestaurant;

    } catch(error){
        console.log("Error in updating restaurant cuisine", error);
    }
}

// updateRestaurant("6a3cd846ff92ecd945460d41", {cuisine: Indian})

app.post("/restaurants/:restaurantId", async (req, res)=>{
    try{
        const updatedRestaurant = await updateRestaurant(req.params.restaurantId, req.body);
        if(updatedRestaurant){
            res.status(200).json({message: "Restaurant updated successfully"});
        } else{
            res.status(404).json({error: "Restaurant not found"});
        }

    } catch(error){
        res.status(500).json({error: "Failed to update restaurant data"});
    }
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Server is running on port" + PORT);
});
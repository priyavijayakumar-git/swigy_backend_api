require('dotenv').config();

const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });
const app = express();
app.use(express.json()); // Middleware to parse JSON request bodies

app.listen(3000, () => console.log('Listening on http://localhost:3000'));
app.get('/', (req, res) => {
    res.send('API is working');
}); 
//api 1-Get http://localhost:3000/restaurants
app.get('/restaurants',async (req, res) => {
    const db_data = await prisma.restaurant.findMany();
    res.send(db_data);
})

//api 2-Post http://localhost:3000/restaurants
app.post("/restaurants", async (req, res) => {
//get the data from the request body
 const data = req.body;
 console.log(data);
 //DB logic to insert data into the database using Prisma
 const new_data =  await prisma.restaurant.create({
    data: {
        id: data.id,
        restaurant_id: data.restaurant_id,
        image_url: data.image_url,
        title: data.title,
        rating: data.rating,
        tag: data.tag,
    }
    });
//send the response back to the client
    res.send(new_data);
})
app.put("/restaurants/", async (req, res) => {
  const data = req.body;

  const updated_data = await prisma.restaurant.update({
    where: { 
        restaurant_id: data.restaurant_id 
    },
    data: {
      restaurant_id: data.restaurant_id,
      image_url: data.image_url,
      title: data.title,
      rating: data.rating,
      tag: data.tag,
    },
  });

  res.send(updated_data);
});
app.delete("/restaurants", async (req, res) => {
  const data = req.body;

  //DB logic to delete data from the database using Prisma
  await prisma.restaurant.delete({
    where: {
      restaurant_id: data.restaurant_id,
    },  
 })
 res.send("Data deleted successfully");
})

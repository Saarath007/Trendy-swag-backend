const express = require('express')
const app = express()
const port = 5070

const cors = require('cors')
app.use(cors());

app.use(express.json());

app.get('/',(req,res) =>{
    res.send('Hello  Sarath')
})



const { MongoClient, ServerApiVersion,ObjectId } = require('mongodb');
const uri = "mongodb+srv://saarathb12_007:Dexter007@cluster0.ukbxpyi.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const Dress = client.db('Trendyswag').collection('Streetwear')

    app.post('/creatshirts',async(req,res)=>{
      const data = req.body;
      const result = await Dress.insertOne(data);
      res.send(result);
    })

    app.get('/shirts',async(req,res)=>{
      const shirt = Dress.find();
      const result = await shirt.toArray();
      res.send(result);
    })

    app.get('/shirtsitem/:id',async(req,res)=>{
      const id= req.params.id;
      const filter ={_id: new ObjectId(id)};
      const result = await Dress.findOne(filter);
      res.send(result);
    })
    
    app.patch('/allproducts/:id',async(req,res)=>{
      const id = req.params.id;
      const updateData = req.body;
      const filter ={_id: new ObjectId(id)};

      const updateDoc = {
        $set: {
          ...updateData
        },
      }
      const options = {upsert: true};
      const result = await Dress.updateOne(filter,updateDoc,options);
      res.send(result);
    })

    app.delete('/removeshirts/:id',async(req,res)=>{
      const id= req.params.id;
       const filter ={_id: new ObjectId(id)};
      const result = await Dress.deleteOne(filter);
      res.status(200).json({success: true, message:"data delete successfully",result})
        })


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);




app.listen(port, () =>{
    console.log(`Example app listening on port ${port}`);
    
})
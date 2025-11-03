const express = require('express')
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

// middleware
app.use(cors())
app.use(express.json());
// const uri = "mongodb+srv://simpleDBUser:<db_password>@crud-server-practices.rbtbow5.mongodb.net/?appName=crud-server-practices"; 
// const uri = "mongodb+srv://simpleDBUser:LIXxLmi8OuQSmkVc@crud-server-practices.rbtbow5.mongodb.net/?appName=crud-server-practices"; 

const uri = "mongodb+srv://simpleDBUser:LIXxLmi8OuQSmkVc@crud-server-practices.rbtbow5.mongodb.net/?appName=crud-server-practices";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri,
    {
        serverApi:
        {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }
    }); 

// middleware app.use(cors()) app.use(express.json()) 
// // simpleDBUser 
// // LIXxLmi8OuQSmkVc 

app.get('/', (req, res) => {
    res.send('Simple crud server is running');
})
async function run() {
    try {
        await client.connect();
        //  Database 

        const usersDB = client.db('usersDB');
        const usersCollection = usersDB.collection('users')

        // Users collection using find , cursor
        app.get('/users', async(req, res) => {

            const cursor = usersCollection.find();
            const result = await cursor.toArray()
            res.send(result);
        })

        app.get('/users/:id', async(req, res) => {
            const id = req.params.id;
            console.log('need user with id', id)
            const query = {_id: new ObjectId(id)}
            const result = await usersCollection.findOne(query)
            res.send(result)
        })
        // add database related apis here 
        app.post('/users', async(req, res) => {
            const newUser = req.body;
            console.log('User info', newUser);
            const result = await usersCollection.insertOne(newUser);
            res.send(result)

        })

        // Update a user
        app.patch('/users/:id', async(req, res) => {
            const id = req.params.id;
            const updateUser = req.body;
            console.log('Updated user',id,updateUser)
            const query = { _id: new ObjectId(id) }
            const update = {
                $set: {
                    name: updateUser.name,
                    email: updateUser.email
                }
            }
            const options = {}
            const result = await usersCollection.updateOne(query, update, options)
            res.send(result);

        })
        // delete a user
        app.delete('/users/:id', async(req, res) => {
            // console.log(req.params.id)

            const id = req.params.id
            const query = {_id : new ObjectId(id)}
            const result = await usersCollection.deleteOne(query);
            res.send(result)
        })

        await client.db('admin').command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
        
    } finally {
        // await client.close()
        // we dont write it 
    }
}
run().catch(console.dir)

app.listen(port, () => {
    console.log(`simple crud server is running on ${port}`)
})
//  // async function run() { // // await // } // run().catch(console.dir)
//  // try { // } catch (error) { // } // finally{ // }
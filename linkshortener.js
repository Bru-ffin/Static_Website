const express = require("express");
const app = express();
const bodyParser = require("body-parser")
const path = require('path');
const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');
const MongoClient = require('mongodb').MongoClient;
const mongoose = require('mongoose');
const { link } = require("os");
const url = 'mongodb://127.0.0.1:27017';
const dbName = 'test';
app.use(bodyParser.urlencoded({     // to support URL-encoded bodies
    extended: true
}));
app.use(express.urlencoded());
async function addLink(link) {
    const uri = 'mongodb://127.0.0.1:27017';
    const mClient = new MongoClient(uri);
    try {
        await mClient.connect();
        //mClient.connect('mongodb://127.0.0.1:27017/test');
        //query test collection for links with name: "[name]"
        const database = mClient.db('test');
        const collection = database.collection('links');
        var query = {};
        const result = await mClient.db("test").collection("links")
            .insertOne(link);
        console.log(`document inserted`);
        //await cursor.forEach(console.dir);
        //console.log(results);
        return true;  
    }
    catch (e) {
        console.error(e);
    }
    finally {
        await mClient.close();
    }
}
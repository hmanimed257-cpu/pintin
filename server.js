const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

let sensorData = {
  temperature: 0,
  humidity: 0
};

// ESP32 envoie données ici
app.post("/sensor",(req,res)=>{

  sensorData.temperature = req.body.temperature;
  sensorData.humidity = req.body.humidity;

  res.send("OK");

});

// Flutter lit ici
app.get("/sensor",(req,res)=>{
  res.json(sensorData);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
  console.log("Server running");
});
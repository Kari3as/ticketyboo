// Take Express out of node_modules
import express from 'express';

// Create new Express server and name it app 
const app = express(); 

// Port the server will listen on
const PORT = 3000; 

// list of case scenarios
const scenarios = [   
    //scenarios objects
    {id: 1, title: "Desktop empty, files gone", product: "FSLogix"},
    {id: 2, title: "Desktop disappeared from my app", product: "AVD"},
    {id: 3, title: "I don't have a Cloud PC", product: "W365"}
     
];

//When someone asks Get /api/scenarios, send scenrios list as JSON
app.get('/api/scenarios', (req, res) => {
    res.json(scenarios);
});

//Start the server and print a message when it's ready
app.listen(PORT, () => {
    console.log(`TicketyBoo API running on http://localhost:${PORT}`);
});
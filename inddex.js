 const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require("fs");

 const app = express();
 const PORT = 5000;

app.use(express.urlencoded({extended: true }));    


// routes 

app.get("/users", (req, res)=> {
    const html =`
    <ul>
        ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join("")}
    </ul>
    `;
    res.send(html);
})

// REST API 
app.get("/api/users", (req, res)=> {
    res.json(users);
})


app.route("/api/users/:id")
    .get( (req, res) => {
    const id = req.params.id;
    const user = users.find(user => user.id === id)
    return res.json(user); 
})
.patch((req, res) =>{
    // edit a user with id 
    return res.json({status: "pending"})
})
.delete((req, res)=> {
    // delete a user from the database
    return res.json({status: "pending"})
})


app.post("/api/users", (req, res)=>{
   const body = req.body;
   console.log(body)
users.push({
    first_name: body.first_name,
    last_name: body.last_name,
    email:     body.email,
    gender: body.gender,
    id: users.length+1 ,
    job_title: body.job_title   
  })
    return res.json({status: "success"})


})


    //create a new user in the database
//     return res.json({status: "pending"})
// })

app.put("/api/users/:id", (req, res)=> {
      // uodate a user 
    return res.json({status: "pending"})
})




 app.listen(PORT, ()=>{
    console.log(`Server is startedat port ${PORT}`);
 })
// const express = require('express');
// const app = express();

// const userModel = require('./usermodel');

// app.get('/', (req, res) =>{
//     res.send("Hey..!!");
// });

// app.get('/create', async (req, res) =>{
//     let createdUser = await userModel.create({
//         name: "Bhavika",
//         email: "bhavika@gmail.com",
//         username: "bhavika19"
//     });
//     res.send(createdUser);
// });

// app.get('/update', async (req, res) =>{
//     let updatedUser = await userModel.findOneAndUpdate({username: "bhavika19"}, {name: "Bhavika Daga"}, {new: true});
//     res.send(updatedUser);
// });

// app.get("/read", async (req, res) =>{
//     let users = await userModel.find();
//     res.send(users);
// });

// app.get("/readtwo", async (req, res) =>{
//     let users = await userModel.findOne({name: "Bhavika"});
//     res.send(users);
// });
// // findOne will find the first person if there are two same name person

// app.get('/delete', async (req, res) =>{
//     let deleted = await userModel.findOneAndDelete({name: "Bhavika Daga"});
//     res.send(deleted);

// })

// app.listen(3003);


// Applying all these in aplication structured form
const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user');
const user = require('./models/user');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/' , (req, res) =>{
    res.render("index");
});

app.get('/read', async (req, res) =>{
    let users = await userModel.find();
    res.render("read", {users: users});
});

app.get('/edit/:userid', async (req, res) => {
    let user = await userModel.findOne({ _id: req.params.userid });
    res.render("edit", {user});
});

app.post('/update/:userid', async (req, res) => {
    let {name, email, image} = req.body;
    let user = await userModel.findOneAndUpdate({_id: req.params.userid}, {name, email, image}, {new:true});
    res.redirect("/read");
});

app.post('/create', async (req, res) =>{
    let{name, email, image} = req.body;

    let createdUser = await userModel.create({
        name,
        email,
        image
    });

    res.redirect("/read");
});

app.get('/delete/:id', async (req, res) =>{
    let users = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/read");
});

app.listen(3000);
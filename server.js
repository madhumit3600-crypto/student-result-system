const express=require('express');
const mongoose=require('mongoose');
const app=express();

const MONGO_URI="mongodb+srv://madhumit3600_db_user:5HCPGgk9mX7JrqC7@cluster0.6trj7a2.mongodb.net/studentDB?appName=Cluster0";

mongoose.connect(MONGO_URI)
.then(()=>console.log('MongoDB connected'))
.catch(err=>console.log('DB Error:',err));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));
 
const userSchema=new mongoose.Schema({username:String,password:String});
const User=mongoose.model('User',userSchema);

app.post('/register',async(req,res)=>{
const{username,password}=req.body;
await User.create({username,password});
res.redirect('/index.html');
});

app.post('/login',async(req,res)=>{
const{username,password}=req.body;
const user=await User.findOne({username,password});
if(user){
res.redirect('/dashbord.html');
}else{
res.send('Invalid credentials.<a href="/index.html">Try again</a>');
}
});

app.listen(3000,function(){
console.log('Server started on port 3000');
});  
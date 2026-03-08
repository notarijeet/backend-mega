import express from 'express';
import dotenv from 'dotenv'
dotenv.config();
const app = express();

const PORT = 3000 || process.env.PORT

app.use(express.json());

let teaData = []
let nextId = 1


app.post('/teas',(req,res)=>{
    const {name,price} = req.body;
    const newId = {id:nextId++,name,price};
    teaData.push(newId)
    res.status(201).send(teaData)
})



//it to show data
app.get('/teas',(req,res)=>{
    res.send(teaData);
})


//get data
app.get('/teas/:id',(req,res)=>{
    const tea = teaData.find(t=>t.id===parseInt(req.params.id))

    if(!tea){
        return res.status(404).send('not found');
    }
    else{
        res.status(200).send(tea)
    }
})



//update teas
app.post('/teas/:id',(req,res)=>{
    const tea = teaData.find(t=>t.id===parseInt(req.params.id))
    
    if(!tea){
        return res.status(404).send('not found');
    }

    const {name,price} = req.body;
    tea.name = name
    tea.price = price
    res.status(200).send(tea);
})



//delete data
app.delete('/teas/:id',(req,res)=>{
    const index = teaData.findIndex(t=>t.id===parseInt(req.params.id));
    if(index==-1){
        return res.status(404).send('not found');
    }
    teaData.splice(index,1);
    return res.status(204).send('deleted');


})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
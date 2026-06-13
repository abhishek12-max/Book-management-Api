const book= require("../model/book");
const addbooks= async (req,res) => {
    try {
         await book.create(req.body);
         res.status(201).send("book added");
    } catch (error) {
        res.status(500).send("something went wrong");
    }
       
}

const getallbooks= async (req,res) => {
    try{ 
         const books = await book.find();
         res.status(200).json(books);
    }catch(err){
       res.status(500).send("something went wrong");
    }
}

const getbookbyid= async (req,res) => {
     try{
        const id= req.params.id;
        const specificbook= await book.findById(id);
        if(specificbook){
            return res.json(specificbook);
        }
        return res.status(404).send("book not found")
        
     }catch(err){
        res.status(500).send("something went wrong");
     }
}

const updatebook= async (req,res) => {
    try{
       const id= req.params.id;
     const updatebook= await book.findByIdAndUpdate(id,req.body);
     if(updatebook){
        res.status(200).send("update book")
     }
     return res.status(404).send("not found book");
    }catch(err){
       res.status(500).send("something went wrong");
    }
    
}

const deletebookbyid = async (req,res) => {
    try{
       const id= req.params.id;
     const deletebook=  await book.findByIdAndDelete(id);
       if(deletebook){
         return res.status(200).send("book deleted");
       }
        return res.status(404).send("book not found");
    }catch(err){
         res.status(500).send("something went wrong");
    }
    
}

module.exports= {
    addbooks,
    getallbooks,
    getbookbyid,
    updatebook,
    deletebookbyid
}
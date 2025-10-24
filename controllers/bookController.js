const { json } = require("express");
const books = require("../models/bookModel")

// add book
exports.addBookController = async (req, res) => {
    console.log("inside 🤣 addbookcontroller");
    console.log(req.body);
    const {title,author,noOfPages,imageUrl,price,discountPrice,abstract,publisher,language,isbn,category}= req.body
    const userMail =req.payload
    var uploadImg=[]
    console.log(req.files);
    
    req.files.map(item=>uploadImg.push(item.filename))
    console.log(title,author,noOfPages,imageUrl,price,discountPrice,abstract,publisher,language,isbn,category,uploadImg,userMail);
    try {
        const existingBook = await books.findOne({title,userMail})
        if(existingBook){
            res.status(401).json("You Have already added the book")
        }else{
            const newBook = new books({
                title,author,noOfPages,imageUrl,price,discountPrice,abstract,publisher,language,isbn,category,uploadImg,userMail
            })
            await newBook.save()
            res.status(200).json(newBook)
        }
    } catch (err) {
        res.status(500),json(err)
    }
    
   

}

//get home books

exports.getHomeBooks= async(req,res)=>{
    console.log("inside 🤣 GetHomeBooks");
    try {
        const allHomeBooks = await books.find().sort({_id:-1}).limit(4)
        res.status(200).json(allHomeBooks)
    } catch (err) {
        res.status(500).json(err)
    }
}

//get All books

exports.getAllBooks= async(req,res)=>{
    console.log("inside 🤣 GetAllBooks");
    const searchKey = req.query.search
    const email =req.payload
    const query ={
        title:{$regex: searchKey,$options:"i"},
        userMail:{$ne:email}  
    }
    try {
        const allBooks = await books.find(query)
        console.log(allBooks);
        
        res.status(200).json(allBooks)
    } catch (err) {
        res.status(500).json(err)
    }
}

//view book 

exports.viewBookController =async(req,res)=>{
    console.log("inside 🤣 viewBookController");
    const {id} = req.params
    console.log(id);
    try {
        const viewBook= await books.findById({_id:id})
        res.status(200).json(viewBook)
    } catch (err) {
        res.status(500).json(err)
    }
}

// get all user books

exports.getAllUserBooksController = async(req,res)=>{
    console.log("inside 🤣 getAllUserBooksController");
    const email =req.payload
    try {
        const allUserBooks = await books.find({userMail:email})
        // console.log(allUserBooks);
        
        res.status(200).json(allUserBooks)
    } catch (err) {
        res.status(500).json(err)
    }
}

// get all user bought books

exports.getAllUserBoughtBooksController = async(req,res)=>{
    console.log("inside 🤣 getAllUserBoughtBooksController");
    const email =req.payload
    try {
        const allUserBoughtBooks = await books.find({bought:email})
        // console.log(allUserBooks);
        
        res.status(200).json(allUserBoughtBooks)
    } catch (err) {
        res.status(500).json(err)
    }
}

// removing user upload books 

exports.deleteUserBookController = async(req,res)=>{
    console.log("Inside deleteUserBookController");
    //get book id
    const {id} = req.params
    console.log(id);
    try {
        await books.findByIdAndDelete({_id:id})
        res.status(200).json("Delete Successfully")
    } catch (err) {
        res.status(500).json(err)
    }
}

/*
*
*
*       Complete the API routing below
*       
*       
*/

'use strict';
const Books = require('../connect').Book;
const mongoose = require('mongoose');

module.exports = function (app) {

  app.route('/api/books')
    .get(function (req, res){
      //response will be array of book objects
      //json res format: [{"_id": bookid, "title": book_title, "commentcount": num_of_comments },...]
      let booksArr = [];
      let books = Books.find();
      if(!books){
        res.send('no books exist');
      }else{
        books.then(function(data){
          data.forEach(function(book){
            booksArr.push({title: book.title, _id: book._id, commentcount: book.comments.length});
          });
          res.json(booksArr);
        });
      }
    })
    
    .post(async function (req, res){
      let title = req.body.title;
      if(!title){ 
        return res.send('missing required field title');
      }else{
        let book = new Books({title: title});
        book = await book.save();
        if(!book){
          return res.send('could not add book');
        }else{
          return res.json({_id: book._id, title: book.title});
        }
      }
      //response will contain new book object including atleast _id and title
    })
    
    .delete(async function(req, res){
      //if successful response will be 'complete delete successful'
      let books = Books.deleteMany();
      books = await books;
      if(books.deletedCount === 0){
        return res.send('could not delete books');
      }else{
        return res.send('complete delete successful');
      }
    });



  app.route('/api/books/:id')
    .get(async function (req, res){
      let _id = req.params.id;
      //json res format: {"_id": bookid, "title": book_title, "comments": [comment,comment,...]}
      if(!_id){
        return res.send('missing required field _id');
      }else if(!mongoose.isValidObjectId(_id)){
        return res.send('invalid _id'); 
      }else{
        let book = Books.findById(_id);
        book = await book;
        if(!book){
          res.send('no book exists');
        }else{
          res.json({title: book.title, _id: book._id, comments: book.comments});
        }
      }
    })
    
    .post(async function(req, res){
      let _id = req.params.id;
      let comment = req.body.comment;
      //json res format same as .get
      if(!_id){
        return res.send('missing required field _id');
      }else if(!comment){
        return res.send('missing required field comment');
      }else if(!mongoose.isValidObjectId(_id)){
        return res.send('invalid _id'); 
      }else{
        let book = Books.findById(_id);
        book = await book;
        if(!book){
          return res.send('no book exists');
        }else{
          book.comments.push(comment);
          book.save();
          res.json({title: book.title, _id: book._id, comments: book.comments});
        }
      }
    })
    
    .delete(async function(req, res){
      //if successful response will be 'delete successful'
      let _id = req.params.id;
      if(!_id){
        return res.send('missing required field _id');
      }else if(!mongoose.isValidObjectId(_id)){
        return res.send('invalid _id'); 
      }else{
        let book = Books.findByIdAndDelete(_id);
        book = await book;
        if(!book){
          return res.send('no book exists');
        }else{
          return res.send('delete successful');
        }
      }
    });
  
};

use("ecommerce")


// db.products.find()
// db.products.find({name:"Mechanical Keyboard"},{name:1,price:1,_id:0})


// first parameter of find method is matcher and second is telling how many fields you want to see in output
// db.products.find({},{name:1,price:1,_id:0})

// using comparison operators
// db.products.find({price:{$gt:3000}})

// using and operator inderctly
// db.products.find({price:{$gte:1000,$lte:3000}})

// using logical operators
// db.products.find({$or:[{category:"Electronics"},{price:{$gte:1000,$lte:3000}}]})


// finding and sorting

// db.products.find({ "category": "Electronics"}).sort({stock:-1}).skip(1)
// db.products.find().sort({stock:-1}).skip(1).limit(2)
use("ecommerce")

// first paramter is for searching document based on any field or operators using $set 
// db.products.updateOne(
//     {name:"Wireless Mouse"},
//     {$set:{name:"mouse"}}
// )


// updating using $inc or $mul
// db.products.updateMany(
//     {category:"Electronics"},
//     {
//         $inc:{price:10}
//     }
// )

// updating using $rename
// db.products.updateMany(
//     {},
//     {
//        $rename:{price:"priceRenamed"}
//     }
// )

// updating using $push for increasing array in document
// db.products.updateMany(
//     {name:"mouse"},
//     {
//      $push:{tags:"more"}
//     }
// )
db.products.find()
use("ecommerce")


// db.sales.insertMany([
// { _id: 1, item: "Apple", price: 10, quantity: 5, category: "Fruit" },
// { _id: 2, item: "Banana", price: 5, quantity: 10, category: "Fruit" },
// { _id: 3, item: "Carrot", price: 8, quantity: 6, category: "Vegetable" },
// { _id: 4, item: "Tomato", price: 6, quantity: 8, category: "Vegetable" },
// { _id: 5, item: "Mango", price: 15, quantity: 3, category: "Fruit" }
// ]);


// using match stage output of s1 ->input for s2->output of s2->input for s3
// db.sales.aggregate([
//     {$match:{category:"Fruit"}},
//     {$group:{
//         _id:"$category",
//         ordercount:{$sum:1}
//     }}
// ])

// db.sales.aggregate([
//     {$group:{
//         _id:"$category",
//         totalSale:{$sum:{$multiply:["$quantity","$price"]}}
//     }}
// ])

// db.sales.aggregate([
//     {$group:{
//         _id:"$category",
//         totalSale:{$sum:{$multiply:["$quantity","$price"]}}
//     }},
//     {$sort:{totalSale:1}}
// ])

// db.sales.aggregate([
//     {$match:{}},
//     {$project:{item:1}}
// ])
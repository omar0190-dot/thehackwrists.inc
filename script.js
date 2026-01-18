// ===============================
// PHONE DATASET (empty)
// ===============================
// You will add your phones here later
const phones = [// ================= APPLE =================
{ name:"iPhone 17 Pro Max", brand:"Apple", cpu:"A19 Bionic", ram:"12GB", storage:"1TB", battery:"4500mAh", camera:"48MP triple", os:"iOS 18", priceCategory:"ultra", type:"camera", price:"$1299", lifespan:"5 years", rating:9, image:"https://store.storeimages.cdn-apple.com/iphone-15-pro-max.jpg" },
{ name:"iPhone 17 Pro", brand:"Apple", cpu:"A19 Bionic", ram:"12GB", storage:"512GB", battery:"4200mAh", camera:"48MP triple", os:"iOS 18", priceCategory:"ultra", type:"gaming", price:"$1199", lifespan:"5 years", rating:9, image:"https://store.storeimages.cdn-apple.com/iphone-15-pro.jpg" },
{ name:"iPhone 17", brand:"Apple", cpu:"A18 Bionic", ram:"8GB", storage:"256GB", battery:"4000mAh", camera:"48MP dual", os:"iOS 18", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://store.storeimages.cdn-apple.com/iphone-15.jpg" },
{ name:"iPhone 17 Plus", brand:"Apple", cpu:"A18 Bionic", ram:"8GB", storage:"256GB", battery:"4300mAh", camera:"48MP dual", os:"iOS 18", priceCategory:"premium", type:"normal", price:"$1099", lifespan:"5 years", rating:8, image:"https://store.storeimages.cdn-apple.com/iphone-15-plus.jpg" },
{ name:"iPhone 16 Pro Max", brand:"Apple", cpu:"A18 Pro", ram:"12GB", storage:"1TB", battery:"4400mAh", camera:"48MP triple", os:"iOS 17", priceCategory:"ultra", type:"camera", price:"$1299", lifespan:"5 years", rating:9, image:"https://store.storeimages.cdn-apple.com/iphone-14-pro-max.jpg" },
{ name:"iPhone 16 Pro", brand:"Apple", cpu:"A18 Pro", ram:"12GB", storage:"512GB", battery:"4200mAh", camera:"48MP triple", os:"iOS 17", priceCategory:"ultra", type:"gaming", price:"$1199", lifespan:"5 years", rating:9, image:"https://store.storeimages.cdn-apple.com/iphone-14-pro.jpg" },
{ name:"iPhone 16", brand:"Apple", cpu:"A17 Bionic", ram:"8GB", storage:"256GB", battery:"4000mAh", camera:"48MP dual", os:"iOS 17", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://store.storeimages.cdn-apple.com/iphone-14.jpg" },
{ name:"iPhone 16 Plus", brand:"Apple", cpu:"A17 Bionic", ram:"8GB", storage:"256GB", battery:"4300mAh", camera:"48MP dual", os:"iOS 17", priceCategory:"premium", type:"normal", price:"$1099", lifespan:"5 years", rating:8, image:"https://store.storeimages.cdn-apple.com/iphone-14-plus.jpg" },
{ name:"iPhone 15 Pro Max", brand:"Apple", cpu:"A17 Pro", ram:"8GB", storage:"1TB", battery:"4422mAh", camera:"48MP triple", os:"iOS 17", priceCategory:"ultra", type:"camera", price:"$1199", lifespan:"5 years", rating:9, image:"https://store.storeimages.cdn-apple.com/iphone-15-pro-max.jpg" },
{ name:"iPhone 15 Pro", brand:"Apple", cpu:"A17 Pro", ram:"8GB", storage:"512GB", battery:"3274mAh", camera:"48MP triple", os:"iOS 17", priceCategory:"ultra", type:"gaming", price:"$999", lifespan:"5 years", rating:9, image:"https://store.storeimages.cdn-apple.com/iphone-15-pro.jpg" },
{ name:"iPhone 15", brand:"Apple", cpu:"A16 Bionic", ram:"6GB", storage:"128GB", battery:"3349mAh", camera:"48MP dual", os:"iOS 17", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://store.storeimages.cdn-apple.com/iphone-15.jpg" },
{ name:"iPhone 15 Plus", brand:"Apple", cpu:"A16 Bionic", ram:"6GB", storage:"128GB", battery:"4383mAh", camera:"48MP dual", os:"iOS 17", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://store.storeimages.cdn-apple.com/iphone-15-plus.jpg" },
{ name:"iPhone SE (2022)", brand:"Apple", cpu:"A15 Bionic", ram:"4GB", storage:"64GB", battery:"2018mAh", camera:"12MP single", os:"iOS 15", priceCategory:"budget", type:"normal", price:"$429", lifespan:"3 years", rating:6, image:"https://store.storeimages.cdn-apple.com/iphone-se.jpg" },
{ name:"iPhone 14 Pro Max", brand:"Apple", cpu:"A16 Bionic", ram:"6GB", storage:"512GB", battery:"4323mAh", camera:"48MP triple", os:"iOS 16", priceCategory:"premium", type:"camera", price:"$1099", lifespan:"5 years", rating:8, image:"https://store.storeimages.cdn-apple.com/iphone-14-pro-max.jpg" },
{ name:"iPhone 14", brand:"Apple", cpu:"A15 Bionic", ram:"6GB", storage:"128GB", battery:"3279mAh", camera:"12MP dual", os:"iOS 16", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://store.storeimages.cdn-apple.com/iphone-14.jpg" },// ================= SAMSUNG =================
{ name:"Galaxy S25 Ultra", brand:"Samsung", cpu:"Snapdragon 8 Elite", ram:"16GB", storage:"1TB", battery:"5000mAh", camera:"200MP quad", os:"Android 15", priceCategory:"ultra", type:"camera", price:"$1199", lifespan:"5 years", rating:9, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s24-ultra-front.jpg" },
{ name:"Galaxy S25+", brand:"Samsung", cpu:"Snapdragon 8 Elite", ram:"12GB", storage:"512GB", battery:"4800mAh", camera:"50MP triple", os:"Android 15", priceCategory:"premium", type:"normal", price:"$1099", lifespan:"5 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s24-plus-front.jpg" },
{ name:"Galaxy S25", brand:"Samsung", cpu:"Snapdragon 8 Elite", ram:"12GB", storage:"256GB", battery:"4500mAh", camera:"50MP triple", os:"Android 15", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s24-front.jpg" },
{ name:"Galaxy Z Fold6", brand:"Samsung", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"1TB", battery:"4800mAh", camera:"50MP triple", os:"Android 14", priceCategory:"ultra", type:"gaming", price:"$1799", lifespan:"5 years", rating:9, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-z-fold5-front.jpg" },
{ name:"Galaxy Z Flip6", brand:"Samsung", cpu:"Snapdragon 8 Gen 3", ram:"8GB", storage:"512GB", battery:"3700mAh", camera:"12MP dual", os:"Android 14", priceCategory:"premium", type:"normal", price:"$1099", lifespan:"4 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-z-flip5-front.jpg" },
{ name:"Galaxy S24 Ultra", brand:"Samsung", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"1TB", battery:"5000mAh", camera:"200MP quad", os:"Android 14", priceCategory:"ultra", type:"camera", price:"$1199", lifespan:"5 years", rating:9, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s24-ultra-front.jpg" },
{ name:"Galaxy S24+", brand:"Samsung", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"512GB", battery:"4800mAh", camera:"50MP triple", os:"Android 14", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s24-plus-front.jpg" },
{ name:"Galaxy S24", brand:"Samsung", cpu:"Snapdragon 8 Gen 3", ram:"8GB", storage:"256GB", battery:"4000mAh", camera:"50MP triple", os:"Android 14", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s24-front.jpg" },
{ name:"Galaxy S23 Ultra", brand:"Samsung", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"1TB", battery:"5000mAh", camera:"200MP quad", os:"Android 13", priceCategory:"ultra", type:"camera", price:"$1199", lifespan:"5 years", rating:9, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s23-ultra-front.jpg" },
{ name:"Galaxy S23+", brand:"Samsung", cpu:"Snapdragon 8 Gen 2", ram:"8GB", storage:"512GB", battery:"4700mAh", camera:"50MP triple", os:"Android 13", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s23-plus-front.jpg" },
{ name:"Galaxy S23", brand:"Samsung", cpu:"Snapdragon 8 Gen 2", ram:"8GB", storage:"256GB", battery:"3900mAh", camera:"50MP triple", os:"Android 13", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s23-front.jpg" },
{ name:"Galaxy Note20 Ultra", brand:"Samsung", cpu:"Snapdragon 865+", ram:"12GB", storage:"512GB", battery:"4500mAh", camera:"108MP triple", os:"Android 11", priceCategory:"premium", type:"camera", price:"$1099", lifespan:"4 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-note20-ultra-front.jpg" },
{ name:"Galaxy Z Fold5", brand:"Samsung", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"1TB", battery:"4400mAh", camera:"50MP triple", os:"Android 13", priceCategory:"ultra", type:"gaming", price:"$1799", lifespan:"5 years", rating:9, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-z-fold5-front.jpg" },
{ name:"Galaxy Z Flip5", brand:"Samsung", cpu:"Snapdragon 8 Gen 2", ram:"8GB", storage:"512GB", battery:"3700mAh", camera:"12MP dual", os:"Android 13", priceCategory:"premium", type:"normal", price:"$999", lifespan:"4 years", rating:8, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-z-flip5-front.jpg" },
{ name:"Galaxy A54 5G", brand:"Samsung", cpu:"Exynos 1380", ram:"8GB", storage:"256GB", battery:"5000mAh", camera:"50MP triple", os:"Android 13", priceCategory:"mid", type:"normal", price:"$449", lifespan:"3 years", rating:7, image:"https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-a54-front.jpg" },// ================= GOOGLE =================
{ name:"Pixel 10 Pro XL", brand:"Google", cpu:"Tensor G5", ram:"16GB", storage:"512GB", battery:"5000mAh", camera:"50MP triple", os:"Android 15", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://store.google.com/product-images/pixel-10-pro-xl.jpg" },
{ name:"Pixel 10 Pro", brand:"Google", cpu:"Tensor G5", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP triple", os:"Android 15", priceCategory:"premium", type:"camera", price:"$999", lifespan:"5 years", rating:9, image:"https://store.google.com/product-images/pixel-10-pro.jpg" },
{ name:"Pixel 10", brand:"Google", cpu:"Tensor G5", ram:"8GB", storage:"128GB", battery:"4500mAh", camera:"50MP dual", os:"Android 15", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://store.google.com/product-images/pixel-10.jpg" },
{ name:"Pixel 9 Pro", brand:"Google", cpu:"Tensor G4", ram:"12GB", storage:"256GB", battery:"5000mAh", camera:"50MP triple", os:"Android 14", priceCategory:"premium", type:"camera", price:"$999", lifespan:"5 years", rating:8, image:"https://store.google.com/product-images/pixel-9-pro.jpg" },
{ name:"Pixel 9", brand:"Google", cpu:"Tensor G4", ram:"8GB", storage:"128GB", battery:"4600mAh", camera:"50MP dual", os:"Android 14", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://store.google.com/product-images/pixel-9.jpg" },
{ name:"Pixel 8 Pro", brand:"Google", cpu:"Tensor G3", ram:"12GB", storage:"512GB", battery:"5050mAh", camera:"50MP triple", os:"Android 13", priceCategory:"ultra", type:"camera", price:"$999", lifespan:"5 years", rating:9, image:"https://store.google.com/product-images/pixel-8-pro.jpg" },
{ name:"Pixel 8", brand:"Google", cpu:"Tensor G3", ram:"8GB", storage:"128GB", battery:"4575mAh", camera:"50MP dual", os:"Android 13", priceCategory:"premium", type:"normal", price:"$699", lifespan:"5 years", rating:8, image:"https://store.google.com/product-images/pixel-8.jpg" },
{ name:"Pixel 7 Pro", brand:"Google", cpu:"Tensor G2", ram:"12GB", storage:"256GB", battery:"5000mAh", camera:"50MP triple", os:"Android 12", priceCategory:"premium", type:"camera", price:"$899", lifespan:"4 years", rating:8, image:"https://store.google.com/product-images/pixel-7-pro.jpg" },
{ name:"Pixel 7", brand:"Google", cpu:"Tensor G2", ram:"8GB", storage:"128GB", battery:"4355mAh", camera:"50MP dual", os:"Android 12", priceCategory:"mid", type:"normal", price:"$599", lifespan:"4 years", rating:7, image:"https://store.google.com/product-images/pixel-7.jpg" },
{ name:"Pixel 6 Pro", brand:"Google", cpu:"Tensor G1", ram:"12GB", storage:"256GB", battery:"5003mAh", camera:"50MP triple", os:"Android 11", priceCategory:"mid", type:"camera", price:"$799", lifespan:"4 years", rating:7, image:"https://store.google.com/product-images/pixel-6-pro.jpg" },
{ name:"Pixel 6", brand:"Google", cpu:"Tensor G1", ram:"8GB", storage:"128GB", battery:"4614mAh", camera:"50MP dual", os:"Android 11", priceCategory:"mid", type:"normal", price:"$599", lifespan:"4 years", rating:7, image:"https://store.google.com/product-images/pixel-6.jpg" },
{ name:"Pixel 5", brand:"Google", cpu:"Snapdragon 765G", ram:"8GB", storage:"128GB", battery:"4080mAh", camera:"12.2MP dual", os:"Android 10", priceCategory:"budget", type:"normal", price:"$499", lifespan:"3 years", rating:6, image:"https://store.google.com/product-images/pixel-5.jpg" },
{ name:"Pixel 4a 5G", brand:"Google", cpu:"Snapdragon 765G", ram:"6GB", storage:"128GB", battery:"3885mAh", camera:"12.2MP dual", os:"Android 10", priceCategory:"budget", type:"normal", price:"$449", lifespan:"3 years", rating:6, image:"https://store.google.com/product-images/pixel-4a-5g.jpg" },
{ name:"Pixel 4 XL", brand:"Google", cpu:"Snapdragon 855", ram:"6GB", storage:"64GB", battery:"3700mAh", camera:"12.2MP dual", os:"Android 9", priceCategory:"budget", type:"normal", price:"$399", lifespan:"3 years", rating:6, image:"https://store.google.com/product-images/pixel-4-xl.jpg" },
{ name:"Pixel 3a", brand:"Google", cpu:"Snapdragon 670", ram:"4GB", storage:"64GB", battery:"3000mAh", camera:"12.2MP single", os:"Android 9", priceCategory:"budget", type:"normal", price:"$349", lifespan:"2 years", rating:5, image:"https://store.google.com/product-images/pixel-3a.jpg" },// ================= XIAOMI =================
{ name:"Xiaomi 15 Ultra", brand:"Xiaomi", cpu:"Snapdragon 8 Elite", ram:"16GB", storage:"1TB", battery:"5000mAh", camera:"200MP Leica quad", os:"Android 15", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-15-ultra.jpg" },
{ name:"Xiaomi 15 Pro", brand:"Xiaomi", cpu:"Snapdragon 8 Elite", ram:"12GB", storage:"512GB", battery:"4800mAh", camera:"50MP Leica triple", os:"Android 15", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-15-pro.jpg" },
{ name:"Xiaomi 15", brand:"Xiaomi", cpu:"Snapdragon 8 Elite", ram:"12GB", storage:"256GB", battery:"4700mAh", camera:"50MP dual", os:"Android 15", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-15.jpg" },
{ name:"Xiaomi 14 Ultra", brand:"Xiaomi", cpu:"Snapdragon 8 Gen 3", ram:"16GB", storage:"1TB", battery:"5000mAh", camera:"200MP Leica quad", os:"Android 14", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-14-ultra.jpg" },
{ name:"Xiaomi 14 Pro", brand:"Xiaomi", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"512GB", battery:"4800mAh", camera:"50MP Leica triple", os:"Android 14", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-14-pro.jpg" },
{ name:"Xiaomi 14", brand:"Xiaomi", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"256GB", battery:"4610mAh", camera:"50MP dual", os:"Android 14", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-14.jpg" },
{ name:"Xiaomi 13 Ultra", brand:"Xiaomi", cpu:"Snapdragon 8 Gen 2", ram:"16GB", storage:"1TB", battery:"5000mAh", camera:"200MP Leica quad", os:"Android 13", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-13-ultra.jpg" },
{ name:"Xiaomi 13 Pro", brand:"Xiaomi", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"512GB", battery:"4820mAh", camera:"50MP Leica triple", os:"Android 13", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-13-pro.jpg" },
{ name:"Xiaomi 13", brand:"Xiaomi", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"256GB", battery:"4500mAh", camera:"50MP dual", os:"Android 13", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-13.jpg" },
{ name:"Xiaomi 12S Ultra", brand:"Xiaomi", cpu:"Snapdragon 8+ Gen 1", ram:"12GB", storage:"512GB", battery:"4860mAh", camera:"50MP Leica quad", os:"Android 12", priceCategory:"premium", type:"camera", price:"$899", lifespan:"4 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-12s-ultra.jpg" },
{ name:"Xiaomi 12 Pro", brand:"Xiaomi", cpu:"Snapdragon 8 Gen 1", ram:"12GB", storage:"256GB", battery:"4600mAh", camera:"50MP triple", os:"Android 12", priceCategory:"premium", type:"normal", price:"$799", lifespan:"4 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-12-pro.jpg" },
{ name:"Xiaomi 12", brand:"Xiaomi", cpu:"Snapdragon 8 Gen 1", ram:"8GB", storage:"128GB", battery:"4500mAh", camera:"50MP dual", os:"Android 12", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://i01.appmifile.com/webfile/globalimg/products/xiaomi-12.jpg" },
{ name:"Xiaomi Mi 11 Ultra", brand:"Xiaomi", cpu:"Snapdragon 888", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"50MP triple", os:"Android 11", priceCategory:"premium", type:"camera", price:"$799", lifespan:"4 years", rating:8, image:"https://i01.appmifile.com/webfile/globalimg/products/mi-11-ultra.jpg" },
{ name:"Xiaomi Mi 11 Pro", brand:"Xiaomi", cpu:"Snapdragon 888", ram:"8GB", storage:"256GB", battery:"4600mAh", camera:"50MP triple", os:"Android 11", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://i01.appmifile.com/webfile/globalimg/products/mi-11-pro.jpg" },
{ name:"Xiaomi Mi 11", brand:"Xiaomi", cpu:"Snapdragon 888", ram:"8GB", storage:"128GB", battery:"4600mAh", camera:"108MP triple", os:"Android 11", priceCategory:"mid", type:"normal", price:"$599", lifespan:"4 years", rating:7, image:"https://i01.appmifile.com/webfile/globalimg/products/mi-11.jpg" },// ================= ONEPLUS =================
{ name:"OnePlus 13 Pro", brand:"OnePlus", cpu:"Snapdragon 8 Elite", ram:"16GB", storage:"512GB", battery:"5000mAh", camera:"50MP Hasselblad triple", os:"Android 15", priceCategory:"ultra", type:"camera", price:"$949", lifespan:"5 years", rating:9, image:"https://image01.oneplus.net/ebp/202312/oneplus-13-pro.jpg" },
{ name:"OnePlus 13", brand:"OnePlus", cpu:"Snapdragon 8 Elite", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP Hasselblad dual", os:"Android 15", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://image01.oneplus.net/ebp/202312/oneplus-13.jpg" },
{ name:"OnePlus 12R", brand:"OnePlus", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"256GB", battery:"5500mAh", camera:"50MP dual", os:"Android 14", priceCategory:"mid", type:"normal", price:"$649", lifespan:"4 years", rating:7, image:"https://image01.oneplus.net/ebp/202312/oneplus-12r.jpg" },
{ name:"OnePlus 12", brand:"OnePlus", cpu:"Snapdragon 8 Gen 3", ram:"16GB", storage:"512GB", battery:"5400mAh", camera:"50MP Hasselblad triple", os:"Android 14", priceCategory:"ultra", type:"camera", price:"$899", lifespan:"5 years", rating:9, image:"https://image01.oneplus.net/ebp/202312/oneplus-12.jpg" },
{ name:"OnePlus 11R", brand:"OnePlus", cpu:"Snapdragon 8+ Gen 1", ram:"12GB", storage:"256GB", battery:"5000mAh", camera:"50MP dual", os:"Android 13", priceCategory:"mid", type:"normal", price:"$599", lifespan:"4 years", rating:7, image:"https://image01.oneplus.net/ebp/202312/oneplus-11r.jpg" },
{ name:"OnePlus 11", brand:"OnePlus", cpu:"Snapdragon 8 Gen 2", ram:"16GB", storage:"512GB", battery:"5000mAh", camera:"50MP Hasselblad triple", os:"Android 13", priceCategory:"premium", type:"camera", price:"$799", lifespan:"5 years", rating:8, image:"https://image01.oneplus.net/ebp/202312/oneplus-11.jpg" },
{ name:"OnePlus 10T", brand:"OnePlus", cpu:"Snapdragon 8+ Gen 1", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP triple", os:"Android 12", priceCategory:"mid", type:"gaming", price:"$649", lifespan:"4 years", rating:7, image:"https://image01.oneplus.net/ebp/202312/oneplus-10t.jpg" },
{ name:"OnePlus 10 Pro", brand:"OnePlus", cpu:"Snapdragon 8 Gen 1", ram:"12GB", storage:"256GB", battery:"5000mAh", camera:"48MP Hasselblad triple", os:"Android 12", priceCategory:"premium", type:"camera", price:"$799", lifespan:"4 years", rating:8, image:"https://image01.oneplus.net/ebp/202312/oneplus-10-pro.jpg" },
{ name:"OnePlus 9 Pro", brand:"OnePlus", cpu:"Snapdragon 888", ram:"12GB", storage:"256GB", battery:"4500mAh", camera:"48MP Hasselblad quad", os:"Android 11", priceCategory:"premium", type:"camera", price:"$699", lifespan:"4 years", rating:8, image:"https://image01.oneplus.net/ebp/202312/oneplus-9-pro.jpg" },
{ name:"OnePlus 9", brand:"OnePlus", cpu:"Snapdragon 888", ram:"8GB", storage:"128GB", battery:"4500mAh", camera:"48MP dual", os:"Android 11", priceCategory:"mid", type:"normal", price:"$599", lifespan:"4 years", rating:7, image:"https://image01.oneplus.net/ebp/202312/oneplus-9.jpg" },
{ name:"OnePlus 8T", brand:"OnePlus", cpu:"Snapdragon 865", ram:"12GB", storage:"256GB", battery:"4500mAh", camera:"48MP quad", os:"Android 11", priceCategory:"mid", type:"normal", price:"$499", lifespan:"3 years", rating:7, image:"https://image01.oneplus.net/ebp/202312/oneplus-8t.jpg" },
{ name:"OnePlus 8 Pro", brand:"OnePlus", cpu:"Snapdragon 865", ram:"12GB", storage:"256GB", battery:"4510mAh", camera:"48MP quad", os:"Android 10", priceCategory:"premium", type:"camera", price:"$599", lifespan:"3 years", rating:7, image:"https://image01.oneplus.net/ebp/202312/oneplus-8-pro.jpg" },
{ name:"OnePlus 7T Pro", brand:"OnePlus", cpu:"Snapdragon 855+", ram:"8GB", storage:"256GB", battery:"4085mAh", camera:"48MP triple", os:"Android 10", priceCategory:"mid", type:"normal", price:"$499", lifespan:"3 years", rating:6, image:"https://image01.oneplus.net/ebp/202312/oneplus-7t-pro.jpg" },
{ name:"OnePlus 7 Pro", brand:"OnePlus", cpu:"Snapdragon 855", ram:"8GB", storage:"128GB", battery:"4000mAh", camera:"48MP triple", os:"Android 9", priceCategory:"mid", type:"normal", price:"$449", lifespan:"3 years", rating:6, image:"https://image01.oneplus.net/ebp/202312/oneplus-7-pro.jpg" },
{ name:"OnePlus 6T", brand:"OnePlus", cpu:"Snapdragon 845", ram:"8GB", storage:"128GB", battery:"3700mAh", camera:"16MP dual", os:"Android 9", priceCategory:"budget", type:"normal", price:"$399", lifespan:"2 years", rating:5, image:"https://image01.oneplus.net/ebp/202312/oneplus-6t.jpg" },// ================= OPPO =================
{ name:"Oppo Find X7 Ultra", brand:"Oppo", cpu:"Snapdragon 8 Elite", ram:"16GB", storage:"1TB", battery:"5000mAh", camera:"50MP Hasselblad quad", os:"Android 15", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://oppostore.com/images/find-x7-ultra.jpg" },
{ name:"Oppo Find X7 Pro", brand:"Oppo", cpu:"Snapdragon 8 Elite", ram:"12GB", storage:"512GB", battery:"4800mAh", camera:"50MP Hasselblad triple", os:"Android 15", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://oppostore.com/images/find-x7-pro.jpg" },
{ name:"Oppo Find X7", brand:"Oppo", cpu:"Snapdragon 8 Elite", ram:"12GB", storage:"256GB", battery:"4700mAh", camera:"50MP dual", os:"Android 15", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://oppostore.com/images/find-x7.jpg" },
{ name:"Oppo Find N3 Flip", brand:"Oppo", cpu:"Dimensity 9200", ram:"12GB", storage:"512GB", battery:"4300mAh", camera:"50MP triple", os:"Android 14", priceCategory:"premium", type:"normal", price:"$1099", lifespan:"4 years", rating:8, image:"https://oppostore.com/images/find-n3-flip.jpg" },
{ name:"Oppo Find N3", brand:"Oppo", cpu:"Snapdragon 8 Gen 2", ram:"16GB", storage:"1TB", battery:"4800mAh", camera:"50MP triple", os:"Android 14", priceCategory:"ultra", type:"gaming", price:"$1799", lifespan:"5 years", rating:9, image:"https://oppostore.com/images/find-n3.jpg" },
{ name:"Oppo Find X6 Pro", brand:"Oppo", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"50MP Hasselblad triple", os:"Android 13", priceCategory:"premium", type:"camera", price:"$999", lifespan:"5 years", rating:8, image:"https://oppostore.com/images/find-x6-pro.jpg" },
{ name:"Oppo Find X6", brand:"Oppo", cpu:"Dimensity 9200", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP dual", os:"Android 13", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://oppostore.com/images/find-x6.jpg" },
{ name:"Oppo Reno10 Pro+", brand:"Oppo", cpu:"Snapdragon 8+ Gen 1", ram:"12GB", storage:"256GB", battery:"4700mAh", camera:"64MP triple", os:"Android 13", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://oppostore.com/images/reno10-pro-plus.jpg" },
{ name:"Oppo Reno10 Pro", brand:"Oppo", cpu:"Snapdragon 778G", ram:"8GB", storage:"256GB", battery:"4600mAh", camera:"50MP triple", os:"Android 13", priceCategory:"mid", type:"normal", price:"$599", lifespan:"4 years", rating:7, image:"https://oppostore.com/images/reno10-pro.jpg" },
{ name:"Oppo Reno10", brand:"Oppo", cpu:"Snapdragon 778G", ram:"8GB", storage:"128GB", battery:"4500mAh", camera:"64MP dual", os:"Android 13", priceCategory:"mid", type:"normal", price:"$499", lifespan:"4 years", rating:7, image:"https://oppostore.com/images/reno10.jpg" },
{ name:"Oppo Find X5 Pro", brand:"Oppo", cpu:"Snapdragon 8 Gen 1", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"50MP Hasselblad triple", os:"Android 12", priceCategory:"premium", type:"camera", price:"$899", lifespan:"4 years", rating:8, image:"https://oppostore.com/images/find-x5-pro.jpg" },
{ name:"Oppo Find X5", brand:"Oppo", cpu:"Snapdragon 888", ram:"8GB", storage:"256GB", battery:"4800mAh", camera:"50MP dual", os:"Android 12", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://oppostore.com/images/find-x5.jpg" },
{ name:"Oppo Reno8 Pro", brand:"Oppo", cpu:"Dimensity 8100", ram:"8GB", storage:"256GB", battery:"4500mAh", camera:"50MP triple", os:"Android 12", priceCategory:"mid", type:"normal", price:"$599", lifespan:"3 years", rating:7, image:"https://oppostore.com/images/reno8-pro.jpg" },
{ name:"Oppo Reno8", brand:"Oppo", cpu:"Dimensity 1300", ram:"8GB", storage:"128GB", battery:"4500mAh", camera:"50MP dual", os:"Android 12", priceCategory:"budget", type:"normal", price:"$499", lifespan:"3 years", rating:6, image:"https://oppostore.com/images/reno8.jpg" },
{ name:"Oppo Find X3 Pro", brand:"Oppo", cpu:"Snapdragon 888", ram:"12GB", storage:"256GB", battery:"4500mAh", camera:"50MP quad", os:"Android 11", priceCategory:"premium", type:"camera", price:"$799", lifespan:"4 years", rating:8, image:"https://oppostore.com/images/find-x3-pro.jpg" },// ================= VIVO =================
{ name:"Vivo X100 Pro+", brand:"Vivo", cpu:"Dimensity 9300", ram:"16GB", storage:"1TB", battery:"5400mAh", camera:"50MP Zeiss quad", os:"Android 15", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://www.vivo.com/images/x100-pro-plus.jpg" },
{ name:"Vivo X100 Pro", brand:"Vivo", cpu:"Dimensity 9300", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"50MP Zeiss triple", os:"Android 15", priceCategory:"premium", type:"camera", price:"$999", lifespan:"5 years", rating:8, image:"https://www.vivo.com/images/x100-pro.jpg" },
{ name:"Vivo X100", brand:"Vivo", cpu:"Dimensity 9300", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP dual", os:"Android 15", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://www.vivo.com/images/x100.jpg" },
{ name:"Vivo X90 Pro+", brand:"Vivo", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"50MP Zeiss quad", os:"Android 14", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://www.vivo.com/images/x90-pro-plus.jpg" },
{ name:"Vivo X90 Pro", brand:"Vivo", cpu:"Dimensity 9200", ram:"12GB", storage:"256GB", battery:"4870mAh", camera:"50MP Zeiss triple", os:"Android 14", priceCategory:"premium", type:"camera", price:"$999", lifespan:"5 years", rating:8, image:"https://www.vivo.com/images/x90-pro.jpg" },
{ name:"Vivo X90", brand:"Vivo", cpu:"Dimensity 9200", ram:"12GB", storage:"256GB", battery:"4810mAh", camera:"50MP dual", os:"Android 14", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://www.vivo.com/images/x90.jpg" },
{ name:"Vivo X80 Pro", brand:"Vivo", cpu:"Snapdragon 8 Gen 1", ram:"12GB", storage:"256GB", battery:"4700mAh", camera:"50MP Zeiss quad", os:"Android 13", priceCategory:"premium", type:"camera", price:"$899", lifespan:"4 years", rating:8, image:"https://www.vivo.com/images/x80-pro.jpg" },
{ name:"Vivo X80", brand:"Vivo", cpu:"Dimensity 9000", ram:"12GB", storage:"256GB", battery:"4500mAh", camera:"50MP dual", os:"Android 13", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://www.vivo.com/images/x80.jpg" },
{ name:"Vivo X70 Pro+", brand:"Vivo", cpu:"Snapdragon 888+", ram:"12GB", storage:"512GB", battery:"4500mAh", camera:"50MP Zeiss quad", os:"Android 12", priceCategory:"premium", type:"camera", price:"$799", lifespan:"4 years", rating:8, image:"https://www.vivo.com/images/x70-pro-plus.jpg" },
{ name:"Vivo X70 Pro", brand:"Vivo", cpu:"Dimensity 1200", ram:"8GB", storage:"256GB", battery:"4450mAh", camera:"50MP triple", os:"Android 12", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://www.vivo.com/images/x70-pro.jpg" },
{ name:"Vivo X70", brand:"Vivo", cpu:"Dimensity 1200", ram:"8GB", storage:"128GB", battery:"4400mAh", camera:"48MP dual", os:"Android 12", priceCategory:"mid", type:"normal", price:"$599", lifespan:"4 years", rating:7, image:"https://www.vivo.com/images/x70.jpg" },
{ name:"Vivo X60 Pro+", brand:"Vivo", cpu:"Snapdragon 870", ram:"12GB", storage:"256GB", battery:"4200mAh", camera:"48MP Zeiss quad", os:"Android 11", priceCategory:"mid", type:"camera", price:"$699", lifespan:"4 years", rating:7, image:"https://www.vivo.com/images/x60-pro-plus.jpg" },
{ name:"Vivo X60 Pro", brand:"Vivo", cpu:"Snapdragon 870", ram:"8GB", storage:"256GB", battery:"4200mAh", camera:"48MP triple", os:"Android 11", priceCategory:"mid", type:"normal", price:"$599", lifespan:"4 years", rating:7, image:"https://www.vivo.com/images/x60-pro.jpg" },
{ name:"Vivo X60", brand:"Vivo", cpu:"Snapdragon 870", ram:"8GB", storage:"128GB", battery:"4200mAh", camera:"48MP dual", os:"Android 11", priceCategory:"budget", type:"normal", price:"$499", lifespan:"3 years", rating:6, image:"https://www.vivo.com/images/x60.jpg" },
{ name:"Vivo V27 Pro", brand:"Vivo", cpu:"Dimensity 8200", ram:"8GB", storage:"256GB", battery:"4600mAh", camera:"50MP triple", os:"Android 13", priceCategory:"mid", type:"normal", price:"$449", lifespan:"3 years", rating:6, image:"https://www.vivo.com/images/v27-pro.jpg" },// ================= HUAWEI =================
{ name:"Huawei Mate 70 Pro+", brand:"Huawei", cpu:"Kirin 9100", ram:"16GB", storage:"1TB", battery:"5200mAh", camera:"50MP Leica quad", os:"HarmonyOS 5", priceCategory:"ultra", type:"camera", price:"$1199", lifespan:"5 years", rating:9, image:"https://consumer.huawei.com/images/mate-70-pro-plus.jpg" },
{ name:"Huawei Mate 70 Pro", brand:"Huawei", cpu:"Kirin 9100", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"50MP Leica triple", os:"HarmonyOS 5", priceCategory:"premium", type:"camera", price:"$1099", lifespan:"5 years", rating:8, image:"https://consumer.huawei.com/images/mate-70-pro.jpg" },
{ name:"Huawei Mate 70", brand:"Huawei", cpu:"Kirin 9100", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP dual", os:"HarmonyOS 5", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://consumer.huawei.com/images/mate-70.jpg" },
{ name:"Huawei P70 Pro+", brand:"Huawei", cpu:"Kirin 9100", ram:"16GB", storage:"1TB", battery:"5000mAh", camera:"50MP Leica quad", os:"HarmonyOS 5", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://consumer.huawei.com/images/p70-pro-plus.jpg" },
{ name:"Huawei P70 Pro", brand:"Huawei", cpu:"Kirin 9100", ram:"12GB", storage:"512GB", battery:"4800mAh", camera:"50MP Leica triple", os:"HarmonyOS 5", priceCategory:"premium", type:"camera", price:"$999", lifespan:"5 years", rating:8, image:"https://consumer.huawei.com/images/p70-pro.jpg" },
{ name:"Huawei P70", brand:"Huawei", cpu:"Kirin 9100", ram:"12GB", storage:"256GB", battery:"4700mAh", camera:"50MP dual", os:"HarmonyOS 5", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://consumer.huawei.com/images/p70.jpg" },
{ name:"Huawei Mate 60 Pro+", brand:"Huawei", cpu:"Kirin 9000S", ram:"12GB", storage:"1TB", battery:"5000mAh", camera:"50MP Leica quad", os:"HarmonyOS 4", priceCategory:"ultra", type:"camera", price:"$1099", lifespan:"5 years", rating:9, image:"https://consumer.huawei.com/images/mate-60-pro-plus.jpg" },
{ name:"Huawei Mate 60 Pro", brand:"Huawei", cpu:"Kirin 9000S", ram:"12GB", storage:"512GB", battery:"4800mAh", camera:"50MP Leica triple", os:"HarmonyOS 4", priceCategory:"premium", type:"camera", price:"$999", lifespan:"5 years", rating:8, image:"https://consumer.huawei.com/images/mate-60-pro.jpg" },
{ name:"Huawei Mate 60", brand:"Huawei", cpu:"Kirin 9000S", ram:"12GB", storage:"256GB", battery:"4700mAh", camera:"50MP dual", os:"HarmonyOS 4", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://consumer.huawei.com/images/mate-60.jpg" },
{ name:"Huawei P60 Pro", brand:"Huawei", cpu:"Snapdragon 8+ Gen 1 (4G)", ram:"12GB", storage:"512GB", battery:"4815mAh", camera:"48MP quad", os:"HarmonyOS 3", priceCategory:"premium", type:"camera", price:"$899", lifespan:"4 years", rating:8, image:"https://consumer.huawei.com/images/p60-pro.jpg" },
{ name:"Huawei P60", brand:"Huawei", cpu:"Snapdragon 8+ Gen 1 (4G)", ram:"8GB", storage:"256GB", battery:"4700mAh", camera:"48MP dual", os:"HarmonyOS 3", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://consumer.huawei.com/images/p60.jpg" },
{ name:"Huawei Mate 50 Pro", brand:"Huawei", cpu:"Snapdragon 8+ Gen 1 (4G)", ram:"12GB", storage:"512GB", battery:"4700mAh", camera:"50MP triple", os:"HarmonyOS 3", priceCategory:"premium", type:"camera", price:"$899", lifespan:"4 years", rating:8, image:"https://consumer.huawei.com/images/mate-50-pro.jpg" },
{ name:"Huawei Mate 50", brand:"Huawei", cpu:"Snapdragon 8+ Gen 1 (4G)", ram:"8GB", storage:"256GB", battery:"4460mAh", camera:"50MP dual", os:"HarmonyOS 3", priceCategory:"mid", type:"normal", price:"$699", lifespan:"4 years", rating:7, image:"https://consumer.huawei.com/images/mate-50.jpg" },
{ name:"Huawei P50 Pro", brand:"Huawei", cpu:"Snapdragon 888 (4G)", ram:"8GB", storage:"256GB", battery:"4360mAh", camera:"50MP quad", os:"HarmonyOS 2", priceCategory:"mid", type:"camera", price:"$699", lifespan:"4 years", rating:7, image:"https://consumer.huawei.com/images/p50-pro.jpg" },
{ name:"Huawei P50", brand:"Huawei", cpu:"Snapdragon 888 (4G)", ram:"8GB", storage:"128GB", battery:"4100mAh", camera:"50MP dual", os:"HarmonyOS 2", priceCategory:"budget", type:"normal", price:"$599", lifespan:"3 years", rating:6, image:"https://consumer.huawei.com/images/p50.jpg" },// ================= SONY =================
{ name:"Xperia 1 VI", brand:"Sony", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"48MP triple", os:"Android 15", priceCategory:"ultra", type:"camera", price:"$1199", lifespan:"5 years", rating:9, image:"https://www.sony.com/images/xperia-1-vi.jpg" },
{ name:"Xperia 5 VI", brand:"Sony", cpu:"Snapdragon 8 Gen 3", ram:"8GB", storage:"256GB", battery:"4500mAh", camera:"48MP triple", os:"Android 15", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://www.sony.com/images/xperia-5-vi.jpg" },
{ name:"Xperia 10 VI", brand:"Sony", cpu:"Snapdragon 6 Gen 1", ram:"6GB", storage:"128GB", battery:"5000mAh", camera:"48MP dual", os:"Android 15", priceCategory:"mid", type:"normal", price:"$499", lifespan:"4 years", rating:7, image:"https://www.sony.com/images/xperia-10-vi.jpg" },
{ name:"Xperia Pro-I II", brand:"Sony", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"1TB", battery:"5000mAh", camera:"1-inch 50MP quad", os:"Android 14", priceCategory:"ultra", type:"camera", price:"$1499", lifespan:"5 years", rating:9, image:"https://www.sony.com/images/xperia-pro-i-ii.jpg" },
{ name:"Xperia 1 V", brand:"Sony", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"48MP triple", os:"Android 14", priceCategory:"ultra", type:"camera", price:"$1199", lifespan:"5 years", rating:9, image:"https://www.sony.com/images/xperia-1-v.jpg" },
{ name:"Xperia 5 V", brand:"Sony", cpu:"Snapdragon 8 Gen 2", ram:"8GB", storage:"256GB", battery:"5000mAh", camera:"48MP triple", os:"Android 14", priceCategory:"premium", type:"normal", price:"$999", lifespan:"5 years", rating:8, image:"https://www.sony.com/images/xperia-5-v.jpg" },
{ name:"Xperia 10 V", brand:"Sony", cpu:"Snapdragon 695", ram:"6GB", storage:"128GB", battery:"5000mAh", camera:"48MP dual", os:"Android 14", priceCategory:"mid", type:"normal", price:"$499", lifespan:"4 years", rating:7, image:"https://www.sony.com/images/xperia-10-v.jpg" },
{ name:"Xperia Pro-I", brand:"Sony", cpu:"Snapdragon 888", ram:"12GB", storage:"512GB", battery:"4500mAh", camera:"1-inch 12MP quad", os:"Android 12", priceCategory:"ultra", type:"camera", price:"$1399", lifespan:"4 years", rating:9, image:"https://www.sony.com/images/xperia-pro-i.jpg" },
{ name:"Xperia 1 IV", brand:"Sony", cpu:"Snapdragon 8 Gen 1", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"12MP triple", os:"Android 13", priceCategory:"premium", type:"camera", price:"$1099", lifespan:"4 years", rating:8, image:"https://www.sony.com/images/xperia-1-iv.jpg" },
{ name:"Xperia 5 IV", brand:"Sony", cpu:"Snapdragon 8 Gen 1", ram:"8GB", storage:"256GB", battery:"5000mAh", camera:"12MP triple", os:"Android 13", priceCategory:"premium", type:"normal", price:"$899", lifespan:"4 years", rating:8, image:"https://www.sony.com/images/xperia-5-iv.jpg" },
{ name:"Xperia 10 IV", brand:"Sony", cpu:"Snapdragon 695", ram:"6GB", storage:"128GB", battery:"5000mAh", camera:"12MP dual", os:"Android 13", priceCategory:"mid", type:"normal", price:"$449", lifespan:"4 years", rating:7, image:"https://www.sony.com/images/xperia-10-iv.jpg" },
{ name:"Xperia 1 III", brand:"Sony", cpu:"Snapdragon 888", ram:"12GB", storage:"512GB", battery:"4500mAh", camera:"12MP triple", os:"Android 12", priceCategory:"premium", type:"camera", price:"$999", lifespan:"4 years", rating:8, image:"https://www.sony.com/images/xperia-1-iii.jpg" },
{ name:"Xperia 5 III", brand:"Sony", cpu:"Snapdragon 888", ram:"8GB", storage:"256GB", battery:"4500mAh", camera:"12MP triple", os:"Android 12", priceCategory:"premium", type:"normal", price:"$899", lifespan:"4 years", rating:8, image:"https://www.sony.com/images/xperia-5-iii.jpg" },
{ name:"Xperia 10 III", brand:"Sony", cpu:"Snapdragon 690", ram:"6GB", storage:"128GB", battery:"4500mAh", camera:"12MP dual", os:"Android 12", priceCategory:"mid", type:"normal", price:"$399", lifespan:"3 years", rating:6, image:"https://www.sony.com/images/xperia-10-iii.jpg" },
{ name:"Xperia 1 II", brand:"Sony", cpu:"Snapdragon 865", ram:"8GB", storage:"256GB", battery:"4000mAh", camera:"12MP triple", os:"Android 11", priceCategory:"premium", type:"camera", price:"$799", lifespan:"3 years", rating:7, image:"https://www.sony.com/images/xperia-1-ii.jpg" },// ================= MOTOROLA =================
{ name:"Motorola Edge 50 Ultra", brand:"Motorola", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"200MP triple", os:"Android 15", priceCategory:"ultra", type:"camera", price:"$999", lifespan:"5 years", rating:9, image:"https://motorola.com/images/edge-50-ultra.jpg" },
{ name:"Motorola Edge 50 Pro", brand:"Motorola", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP triple", os:"Android 15", priceCategory:"premium", type:"normal", price:"$899", lifespan:"5 years", rating:8, image:"https://motorola.com/images/edge-50-pro.jpg" },
{ name:"Motorola Edge 50", brand:"Motorola", cpu:"Snapdragon 8 Gen 3", ram:"8GB", storage:"128GB", battery:"4700mAh", camera:"50MP dual", os:"Android 15", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://motorola.com/images/edge-50.jpg" },
{ name:"Motorola Razr 50 Ultra", brand:"Motorola", cpu:"Snapdragon 8 Gen 3", ram:"12GB", storage:"512GB", battery:"3800mAh", camera:"50MP dual", os:"Android 15", priceCategory:"premium", type:"normal", price:"$1099", lifespan:"4 years", rating:8, image:"https://motorola.com/images/razr-50-ultra.jpg" },
{ name:"Motorola Razr 50", brand:"Motorola", cpu:"Snapdragon 8 Gen 3", ram:"8GB", storage:"256GB", battery:"3800mAh", camera:"50MP dual", os:"Android 15", priceCategory:"premium", type:"normal", price:"$999", lifespan:"4 years", rating:8, image:"https://motorola.com/images/razr-50.jpg" },
{ name:"Motorola Edge 40 Ultra", brand:"Motorola", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"512GB", battery:"5000mAh", camera:"200MP triple", os:"Android 14", priceCategory:"ultra", type:"camera", price:"$899", lifespan:"5 years", rating:9, image:"https://motorola.com/images/edge-40-ultra.jpg" },
{ name:"Motorola Edge 40 Pro", brand:"Motorola", cpu:"Snapdragon 8 Gen 2", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP triple", os:"Android 14", priceCategory:"premium", type:"normal", price:"$799", lifespan:"5 years", rating:8, image:"https://motorola.com/images/edge-40-pro.jpg" },
{ name:"Motorola Edge 40", brand:"Motorola", cpu:"Snapdragon 8 Gen 2", ram:"8GB", storage:"128GB", battery:"4700mAh", camera:"50MP dual", os:"Android 14", priceCategory:"premium", type:"normal", price:"$699", lifespan:"5 years", rating:8, image:"https://motorola.com/images/edge-40.jpg" },
{ name:"Motorola Razr 40 Ultra", brand:"Motorola", cpu:"Snapdragon 8+ Gen 1", ram:"12GB", storage:"512GB", battery:"3800mAh", camera:"50MP dual", os:"Android 13", priceCategory:"premium", type:"normal", price:"$999", lifespan:"4 years", rating:8, image:"https://motorola.com/images/razr-40-ultra.jpg" },
{ name:"Motorola Razr 40", brand:"Motorola", cpu:"Snapdragon 8+ Gen 1", ram:"8GB", storage:"256GB", battery:"3800mAh", camera:"50MP dual", os:"Android 13", priceCategory:"premium", type:"normal", price:"$899", lifespan:"4 years", rating:8, image:"https://motorola.com/images/razr-40.jpg" },
{ name:"Motorola Edge 30 Ultra", brand:"Motorola", cpu:"Snapdragon 8+ Gen 1", ram:"12GB", storage:"512GB", battery:"4610mAh", camera:"200MP triple", os:"Android 13", priceCategory:"ultra", type:"camera", price:"$899", lifespan:"4 years", rating:9, image:"https://motorola.com/images/edge-30-ultra.jpg" },
{ name:"Motorola Edge 30 Pro", brand:"Motorola", cpu:"Snapdragon 8 Gen 1", ram:"12GB", storage:"256GB", battery:"4800mAh", camera:"50MP triple", os:"Android 12", priceCategory:"premium", type:"normal", price:"$799", lifespan:"4 years", rating:8, image:"https://motorola.com/images/edge-30-pro.jpg" },
{ name:"Motorola Edge 30", brand:"Motorola", cpu:"Snapdragon 778G+", ram:"8GB", storage:"128GB", battery:"4020mAh", camera:"50MP dual", os:"Android 12", priceCategory:"mid", type:"normal", price:"$499", lifespan:"3 years", rating:7, image:"https://motorola.com/images/edge-30.jpg" },
{ name:"Motorola Edge 20 Pro", brand:"Motorola", cpu:"Snapdragon 870", ram:"8GB", storage:"256GB", battery:"4500mAh", camera:"108MP triple", os:"Android 11", priceCategory:"mid", type:"camera", price:"$599", lifespan:"3 years", rating:7, image:"https://motorola.com/images/edge-20-pro.jpg" },
{ name:"Motorola Edge 20", brand:"Motorola", cpu:"Snapdragon 778G", ram:"8GB", storage:"128GB", battery:"4000mAh", camera:"108MP dual", os:"Android 11", priceCategory:"budget", type:"normal", price:"$399", lifespan:"3 years", rating:6, image:"https://motorola.com/images/edge-20.jpg" }];

// ===============================
// SIDEBAR TOGGLE
// ===============================
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  sidebar.style.width = sidebar.style.width === "250px" ? "0" : "250px";
}

// ===============================
// NAVIGATION FUNCTIONS
// ===============================
function goHome() {
  renderCatalog([]);
}
function showPopular() {
  renderCatalog(phones.filter(p => p.brand === "Popular"));
}
function showBudget() {
  renderCatalog(phones.filter(p => p.priceCategory === "mid"));
}
function showFlagship() {
  renderCatalog(phones.filter(p => p.priceCategory === "ultra"));
}
function showMidrange() {
  renderCatalog(phones.filter(p => p.priceCategory === "premium"));
}

// ===============================
// RENDER CATALOG
// ===============================
function renderCatalog(list) {
  const catalog = document.getElementById("catalog");
  catalog.innerHTML = "";
  if (list.length === 0) {
    catalog.innerHTML = "<p>No phones found. Try searching or selecting a filter.</p>";
    return;
  }
  list.forEach(phone => {
    const card = document.createElement("div");
    card.className = "phone-card";
    card.innerHTML = `
      <h3>${phone.name}</h3>
      <p><strong>Brand:</strong> ${phone.brand}</p>
      <p><strong>Price:</strong> ${phone.price}</p>
    `;
    card.onclick = () => showPhoneDetail(phone);
    catalog.appendChild(card);
  });
}

// ===============================
// PHONE DETAIL MODAL
// ===============================
function showPhoneDetail(phone) {
  const stats = document.getElementById("phoneStats");
  const image = document.getElementById("phoneImage");

  stats.innerHTML = `
    <h2>${phone.name}</h2>
    <p><strong>Brand:</strong> ${phone.brand}</p>
    <p><strong>CPU:</strong> ${phone.cpu}</p>
    <p><strong>RAM:</strong> ${phone.ram}</p>
    <p><strong>Storage:</strong> ${phone.storage}</p>
    <p><strong>Battery:</strong> ${phone.battery}</p>
    <p><strong>Camera:</strong> ${phone.camera}</p>
    <p><strong>OS:</strong> ${phone.os}</p>
    <p><strong>Price:</strong> ${phone.price}</p>
    <p><strong>Average Lifespan:</strong> ${phone.lifespan}</p>
    <p><strong>User Preference Rating:</strong> ${phone.rating}/10</p>
    <p><strong>Type:</strong> ${phone.type}</p>
  `;
  image.src = phone.image;
  image.alt = phone.name;

  openModal("phoneModal");
}

// ===============================
// SEARCH & FILTERS
// ===============================
function searchPhones() {
  const query = document.getElementById("searchBar").value.toLowerCase();
  const filtered = phones.filter(p =>
    p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query)
  );
  renderCatalog(filtered);
}

function filterPhones() {
  const brand = document.getElementById("brandFilter").value;
  const price = document.getElementById("priceFilter").value;
  const type = document.getElementById("typeFilter").value;

  let filtered = phones;

  if (brand) filtered = filtered.filter(p => p.brand === brand);
  if (price) filtered = filtered.filter(p => p.priceCategory === price);
  if (type) filtered = filtered.filter(p => p.type === type);

  renderCatalog(filtered);
}

// ===============================
// SCROLL TO CATALOG
// ===============================
function scrollToCatalog() {
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
}

// ===============================
// MODAL FUNCTIONS
// ===============================
function openModal(id) {
  document.getElementById(id).style.display = "block";
}
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// ===============================
// INITIAL STATE
// ===============================
renderCatalog([]);
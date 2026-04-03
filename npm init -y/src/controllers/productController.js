// src/controllers/productController.js
const Product = require('../models/Product');

// GET /api/products
const getProducts = async (req, res, next) => {
  try {
    const { category, brand, badge, sort = 'newest', page = 1, limit = 16, minPrice, maxPrice, q } = req.query;

    const filter = { inStock: true };
    if (category) filter.category = category;
    if (brand)    filter.brand    = brand;
    if (badge)    filter.badge    = badge;
    if (q)        filter.name     = { $regex: q, $options: 'i' };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const sortMap = {
      'newest':     { createdAt: -1 },
      'price-low':  { price:  1 },
      'price-high': { price: -1 },
      'rating':     { rating: -1 },
    };

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter).sort(sortMap[sort] || sortMap.newest).skip(skip).limit(Number(limit));

    res.status(200).json({ success: true, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)), products });
  } catch (err) { next(err); }
};

// GET /api/products/:id
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    res.status(200).json({ success: true, product });
  } catch (err) { next(err); }
};

// POST /api/products/seed  (dev only)
const seedProducts = async (req, res, next) => {
  try {
    await Product.deleteMany();
    const products = [
      { brand:'H&M',        name:'Ribbed Jersey Midi Dress',        price:1299, old:2499, rating:4.5, reviews:1204, badge:'new',        category:'dresses', sizes:['XS','S','M','L','XL'],  colors:['#e8144d','#1a1a2e','#f5f5dc'], img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=533&fit=crop' },
      { brand:'Zara',       name:'Floral Wrap Midi Dress',          price:2990, old:4990, rating:4.3, reviews:876,  badge:'trending',   category:'dresses', sizes:['S','M','L','XL'],       colors:['#ffb6c1','#fff','#9b59b6'],   img:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=533&fit=crop' },
      { brand:'AND',        name:'Solid Puff Sleeve Crop Top',      price:799,  old:1499, rating:4.7, reviews:2341, badge:'bestseller', category:'tops',    sizes:['XS','S','M','L'],       colors:['#fff','#111','#e67e22'],      img:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=533&fit=crop' },
      { brand:'Biba',       name:'Embroidered Anarkali Suit Set',   price:2799, old:5499, rating:4.8, reviews:1876, badge:'bestseller', category:'ethnic',  sizes:['S','M','L','XL','XXL'], colors:['#e67e22','#9b59b6','#e8144d'],img:'https://images.unsplash.com/photo-1594938298603-a2b12b9d1f47?w=400&h=533&fit=crop' },
      { brand:'Mango',      name:'Linen Blazer Co-ord Set',         price:4499, old:7999, rating:4.6, reviews:432,  badge:'trending',   category:'coords',  sizes:['XS','S','M','L'],       colors:['#f5f5dc','#111','#3498db'],   img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=533&fit=crop' },
      { brand:'Forever 21', name:'High-Rise Flared Denim Jeans',    price:1899, old:3499, rating:4.4, reviews:998,  badge:'new',        category:'bottoms', sizes:['26','28','30','32','34'],colors:['#3498db','#111','#9b59b6'],   img:'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=533&fit=crop' },
      { brand:'H&M',        name:'Strappy Bodycon Mini Dress',      price:999,  old:1799, rating:4.1, reviews:543,  badge:'sale',       category:'dresses', sizes:['XS','S','M','L'],       colors:['#111','#e8144d','#ffb6c1'],   img:'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=400&h=533&fit=crop' },
      { brand:'Zara',       name:'Oversized Graphic Sweatshirt',    price:2299, old:3999, rating:4.5, reviews:721,  badge:'new',        category:'tops',    sizes:['XS','S','M','L','XL'],  colors:['#f5f5dc','#fff','#3498db'],   img:'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=533&fit=crop' },
      { brand:'W for Woman',name:'Tiered Maxi Skirt',               price:1999, old:3499, rating:4.3, reviews:445,  badge:'trending',   category:'bottoms', sizes:['S','M','L','XL'],       colors:['#e67e22','#e8144d','#9b59b6'],img:'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&h=533&fit=crop' },
      { brand:'Biba',       name:'Chikankari Straight Palazzo Set', price:3199, old:5999, rating:4.7, reviews:1123, badge:'bestseller', category:'ethnic',  sizes:['S','M','L','XL','XXL'], colors:['#fff','#ffb6c1','#1abc9c'],   img:'https://images.unsplash.com/photo-1542457214-c08b4b9f7d45?w=400&h=533&fit=crop' },
    ];
    const inserted = await Product.insertMany(products);
    res.status(201).json({ success: true, message: `${inserted.length} products seeded!`, products: inserted });
  } catch (err) { next(err); }
};

module.exports = { getProducts, getProductById, seedProducts };

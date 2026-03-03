import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SubVisual from '../components/SubVisual';
import ProductList from '../components/ProductList';

const ProductPage = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // 16 Unique Fashion Images from Unsplash
    const fashionImages = [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1529139574466-a302d2d3f524?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1503341455253-b2e72333dbdb?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1485230946086-1d99d529a763?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1518602164578-cd0074062767?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1550614000-4b9519e02099?w=500&auto=format&fit=crop&q=60'
    ];

    const generateProduct = (id, imageIndex) => {
      const originalPrice = (Math.floor(Math.random() * 20) + 5) * 10000;
      const discountRate = Math.floor(Math.random() * 30) + 10;
      const price = Math.floor(originalPrice * (1 - discountRate / 100) / 100) * 100;
      const couponPrice = Math.floor(price * 0.9 / 100) * 100;

      return {
        id: `prod-${id}`,
        name: `${category ? category.toUpperCase() : '상품'} 아이템 ${id + 1}`,
        originalPrice,
        discountRate,
        price,
        couponPrice,
        image: fashionImages[imageIndex % fashionImages.length]
      };
    };

    // Generate 12 products
    const items = Array.from({ length: 12 }).map((_, i) => generateProduct(i, i));
    setProducts(items);
  }, [category]);

  const getTitle = () => {
    switch (category) {
      case 'top': return '상의';
      case 'bottom': return '하의';
      case 'bag': return '가방';
      case 'shoes': return '신발';
      default: return 'PRODUCTS';
    }
  };

  return (
    <>
      <SubVisual title={getTitle()} bgImage="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop" />
      <ProductList id="products" title={getTitle()} products={products} />
    </>
  );
};

export default ProductPage;
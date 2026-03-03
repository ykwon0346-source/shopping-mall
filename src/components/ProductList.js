import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 80px 0;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 42px;
  margin-bottom: 60px;
  font-weight: 800;
  letter-spacing: -1px;
  color: #222;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 50px 30px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const ProductCard = styled.div`
  cursor: pointer;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-10px);
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 450px;
  overflow: hidden;
  border-radius: 8px;
  margin-bottom: 20px;
  background-color: #f5f5f5;
  position: relative;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;

  ${ProductCard}:hover & {
    transform: scale(1.05);
  }
`;

const ProductInfo = styled.div`
  padding: 0 5px;
`;

const ProductName = styled.h3`
  font-size: 18px;
  margin: 0 0 10px;
  font-weight: 600;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 5px;
  flex-wrap: wrap;
`;

const DiscountRate = styled.span`
  color: #ff5000;
  font-weight: 800;
  font-size: 20px;
`;

const Price = styled.span`
  color: #333;
  font-weight: 800;
  font-size: 20px;
`;

const OriginalPrice = styled.span`
  color: #aaa;
  text-decoration: line-through;
  font-size: 16px;
`;

const CouponPrice = styled.div`
  font-size: 15px;
  color: #666;
  margin-top: 5px;

  span {
    color: #333;
    font-weight: 700;
  }
`;

const ProductList = ({ id, title, products }) => {
  return (
    <Section id={id}>
      <SectionTitle>{title}</SectionTitle>
      <ProductGrid>
        {products.map(product => (
          <ProductCard key={product.id}>
            <ImageWrapper>
              <ProductImage src={product.image} alt={product.name} />
            </ImageWrapper>
            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <PriceContainer>
                <DiscountRate>{product.discountRate}%</DiscountRate>
                <Price>{product.price.toLocaleString()}원</Price>
                <OriginalPrice>{product.originalPrice.toLocaleString()}</OriginalPrice>
              </PriceContainer>
              <CouponPrice>
                쿠폰할인가 <span>{product.couponPrice.toLocaleString()}원</span>
              </CouponPrice>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>
    </Section>
  );
};

export default ProductList;
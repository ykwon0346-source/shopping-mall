import React from 'react';
import styled from 'styled-components';

const VisualContainer = styled.div`
  height: 400px;
  background-image: url(${props => props.bgImage || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop'});
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 60px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.4);
  }
`;

const Title = styled.h2`
  color: #fff;
  font-size: 48px;
  font-weight: 700;
  position: relative;
  z-index: 1;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const SubVisual = ({ title, bgImage }) => {
  return (
    <VisualContainer bgImage={bgImage}>
      <Title>{title}</Title>
    </VisualContainer>
  );
};

export default SubVisual;
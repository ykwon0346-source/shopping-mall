import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';

const Container = styled.div`
  max-width: 500px;
  margin: 100px auto;
  padding: 60px 40px;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  background-color: #fff;
`;

const IconWrapper = styled.div`
  font-size: 60px;
  color: #007bff;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 28px;
  margin-bottom: 15px;
  color: #333;
`;

const Message = styled.p`
  font-size: 16px;
  color: #666;
  margin-bottom: 40px;
  line-height: 1.6;
`;

const Button = styled(Link)`
  display: inline-block;
  padding: 12px 30px;
  background-color: #007bff;
  color: #fff;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0056b3;
  }
`;

const SignupSuccess = () => {
  return (
    <Container>
      <IconWrapper>
        <FiCheckCircle />
      </IconWrapper>
      <Title>회원가입 완료!</Title>
      <Message>
        쇼핑몰 회원가입을 축하합니다.<br />
        이제 로그인하여 다양한 혜택을 누려보세요.
      </Message>
      <Button to="/login">로그인하러 가기</Button>
    </Container>
  );
};

export default SignupSuccess;
import React from 'react';
import styled from 'styled-components';
import { FiInstagram, FiFacebook, FiTwitter, FiYoutube } from 'react-icons/fi';

const FooterContainer = styled.footer`
  background-color: #1a1a1a;
  color: #fff;
  padding: 80px 0 40px;
  margin-top: 100px;
  font-size: 14px;
`;

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
`;

const FooterSection = styled.div`
  h3 {
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 25px;
    color: #fff;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  p {
    color: #999;
    line-height: 1.8;
    margin-bottom: 15px;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    margin-bottom: 12px;
  }

  a {
    color: #999;
    text-decoration: none;
    transition: color 0.3s;

    &:hover {
      color: #fff;
    }
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 15px;

  a {
    font-size: 20px;
    color: #999;
    transition: color 0.3s;

    &:hover {
      color: #fff;
    }
  }
`;

const Copyright = styled.div`
  text-align: center;
  margin-top: 60px;
  padding-top: 30px;
  border-top: 1px solid #333;
  color: #666;
  font-size: 13px;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>Customer Center</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>1234-5678</p>
          <p>
            평일 09:00 - 18:00<br />
            점심시간 12:00 - 13:00<br />
            (토/일/공휴일 휴무)
          </p>
        </FooterSection>

        <FooterSection>
          <h3>Company Info</h3>
          <p>
            상호명: (주)쇼핑몰<br />
            대표자: 홍길동<br />
            사업자등록번호: 123-45-67890<br />
            주소: 서울특별시 강남구 테헤란로 123
          </p>
          <p>통신판매업신고: 2024-서울강남-0000</p>
        </FooterSection>

        <FooterSection>
          <h3>Menu</h3>
          <ul>
            <li><a href="#about">회사소개</a></li>
            <li><a href="#terms">이용약관</a></li>
            <li><a href="#privacy">개인정보처리방침</a></li>
            <li><a href="#guide">이용안내</a></li>
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>Follow Us</h3>
          <p>다양한 소식을 받아보세요.</p>
          <SocialIcons>
            <a href="#instagram"><FiInstagram /></a>
            <a href="#facebook"><FiFacebook /></a>
            <a href="#twitter"><FiTwitter /></a>
            <a href="#youtube"><FiYoutube /></a>
          </SocialIcons>
        </FooterSection>
      </FooterContent>
      <Copyright>
        &copy; 2024 Shopping Mall. All rights reserved.
      </Copyright>
    </FooterContainer>
  );
};

export default Footer;
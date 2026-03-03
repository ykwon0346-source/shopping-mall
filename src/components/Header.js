import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FiUser, FiLogIn } from 'react-icons/fi';

const HeaderContainer = styled.header`
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const HeaderContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 28px;
  font-weight: 800;
  color: #007bff;
  text-decoration: none;
  flex: 1;
`;

const Nav = styled.nav`
  flex: 2;
  display: flex;
  justify-content: center;
`;

const MainMenu = styled.ul`
  list-style: none;
  display: flex;
  gap: 50px;
  margin: 0;
  padding: 0;
`;

const DropdownMenu = styled.ul`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background-color: #fff;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  border-radius: 8px;
  padding: 10px 0;
  min-width: 160px;
  display: flex;
  flex-direction: column;
  gap: 0;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 100;
  list-style: none;
  margin: 0;

  li {
    width: 100%;
  }

  a {
    font-size: 15px;
    padding: 12px 20px;
    color: #555;
    font-weight: 400;
    white-space: nowrap;
    text-align: center;
    display: block;
    text-decoration: none;
    transition: background-color 0.2s, color 0.2s;

    &:hover {
      background-color: #f8f9fa;
      color: #007bff;
    }
  }
`;

const NavItem = styled.li`
  position: relative;

  & > a {
    text-decoration: none;
    color: #333;
    font-weight: 600;
    font-size: 18px;
    transition: color 0.3s;
    padding: 10px 0;
    display: block;

    &:hover {
      color: #007bff;
    }
  }

  &:hover ${DropdownMenu} {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0);
  }
`;

const UserActions = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  gap: 20px;

  a {
    color: #333;
    font-size: 24px;
    transition: color 0.3s;
    display: flex;
    align-items: center;

    &:hover {
      color: #007bff;
    }
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">SHOPPING MALL</Logo>
        <Nav>
          <MainMenu>
            <NavItem>
              <Link to="/products">Products</Link>
              <DropdownMenu>
                <li><Link to="/products/top">상의</Link></li>
                <li><Link to="/products/bottom">하의</Link></li>
                <li><Link to="/products/bag">가방</Link></li>
                <li><Link to="/products/shoes">신발</Link></li>
              </DropdownMenu>
            </NavItem>
            <NavItem>
              <Link to="/board/review">Review</Link>
            </NavItem>
            <NavItem>
              <Link to="/board/event">Event</Link>
            </NavItem>
            <NavItem>
              <Link to="/board/notice">Community</Link>
              <DropdownMenu>
                <li><Link to="/board/notice">공지사항</Link></li>
                <li><Link to="/faq">자주하는질문</Link></li>
                <li><Link to="/board/qna">상품문의</Link></li>
              </DropdownMenu>
            </NavItem>
          </MainMenu>
        </Nav>
        <UserActions>
          <Link to="/login" title="로그인"><FiLogIn /></Link>
          <Link to="/signup" title="회원가입"><FiUser /></Link>
        </UserActions>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
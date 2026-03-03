import React, { useState } from 'react';
import styled from 'styled-components';
import SubVisual from '../components/SubVisual';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
`;

const FaqList = styled.div`
  margin-top: 40px;
`;

const FaqItem = styled.div`
  border-bottom: 1px solid #ddd;
`;

const Question = styled.div`
  padding: 20px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #333;
  background-color: ${props => props.isOpen ? '#f8f9fa' : '#fff'};
  transition: background-color 0.3s;

  &:hover {
    background-color: #f8f9fa;
  }
`;

const Answer = styled.div`
  padding: 20px;
  color: #666;
  line-height: 1.6;
  display: ${props => props.isOpen ? 'block' : 'none'};
  background-color: #f8f9fa;
`;

const FaqPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    { q: '배송은 얼마나 걸리나요?', a: '평일 기준 2~3일 소요됩니다.' },
    { q: '교환/반품은 어떻게 하나요?', a: '마이페이지 > 주문내역에서 신청 가능합니다.' },
    { q: '회원가입 혜택은 무엇인가요?', a: '신규 가입 시 10% 할인 쿠폰을 드립니다.' },
    { q: '비회원 주문도 가능한가요?', a: '네, 가능합니다. 주문 조회 시 주문번호가 필요합니다.' },
    { q: '결제 수단은 어떤 것이 있나요?', a: '신용카드, 무통장입금, 휴대폰결제 등이 가능합니다.' }
  ];

  return (
    <>
      <SubVisual title="FAQ" bgImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" />
      <Container>
        <FaqList>
          {faqs.map((faq, index) => (
            <FaqItem key={index}>
              <Question onClick={() => toggleFaq(index)} isOpen={openIndex === index}>
                Q. {faq.q}
                <span>{openIndex === index ? '-' : '+'}</span>
              </Question>
              <Answer isOpen={openIndex === index}>
                A. {faq.a}
              </Answer>
            </FaqItem>
          ))}
        </FaqList>
      </Container>
    </>
  );
};

export default FaqPage;
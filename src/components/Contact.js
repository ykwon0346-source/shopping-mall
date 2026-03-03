import React from 'react';
import styled from 'styled-components';

const ContactSection = styled.section`
  background-color: #f8f9fa;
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

const ContactForm = styled.form`
  max-width: 700px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0 20px;

  input,
  textarea {
    padding: 15px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 16px;
    font-family: inherit;
  }

  textarea {
    height: 200px;
    resize: vertical;
  }

  button {
    padding: 15px 30px;
    background-color: #007bff;
    color: #fff;
    border: none;
    border-radius: 6px;
    font-size: 18px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s;

    &:hover {
      background-color: #0056b3;
    }
  }
`;

const Contact = () => {
  return (
    <ContactSection id="contact">
      <SectionTitle>CONTACT US</SectionTitle>
      <ContactForm onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="이름" required />
        <input type="email" placeholder="이메일" required />
        <textarea placeholder="문의 내용을 입력해주세요" required></textarea>
        <button type="submit">문의하기</button>
      </ContactForm>
    </ContactSection>
  );
};

export default Contact;
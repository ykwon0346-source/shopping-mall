import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import SubVisual from '../components/SubVisual';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 60px 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-weight: 600;
  color: #333;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
`;

const TextArea = styled.textarea`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  height: 300px;
  resize: vertical;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
`;

const Button = styled.button`
  padding: 12px 30px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  background-color: ${props => props.primary ? '#007bff' : '#f8f9fa'};
  color: ${props => props.primary ? '#fff' : '#333'};
  border: ${props => props.primary ? 'none' : '1px solid #ddd'};

  &:hover {
    background-color: ${props => props.primary ? '#0056b3' : '#e2e6ea'};
  }
`;

const BoardWrite = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const getTitle = () => {
    switch (type) {
      case 'review': return 'REVIEW';
      case 'event': return 'EVENT';
      case 'notice': return '공지사항';
      case 'qna': return '상품문의';
      default: return 'BOARD';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // 실제로는 API 호출하여 저장해야 함
    alert('게시글이 등록되었습니다.');
    navigate(`/board/${type}`);
  };

  return (
    <>
      <SubVisual title={getTitle()} />
      <Container>
        <h2 style={{ marginBottom: '30px', textAlign: 'center' }}>글쓰기</h2>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>제목</Label>
            <Input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="제목을 입력하세요"
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>내용</Label>
            <TextArea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="내용을 입력하세요"
              required
            />
          </FormGroup>
          <ButtonGroup>
            <Button type="button" onClick={() => navigate(-1)}>취소</Button>
            <Button type="submit" primary>등록</Button>
          </ButtonGroup>
        </Form>
      </Container>
    </>
  );
};

export default BoardWrite;
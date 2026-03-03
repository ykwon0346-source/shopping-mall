import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import SubVisual from '../components/SubVisual';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
`;

const PostHeader = styled.div`
  border-bottom: 1px solid #ddd;
  padding-bottom: 20px;
  margin-bottom: 30px;
`;

const Title = styled.h2`
  font-size: 24px;
  margin-bottom: 15px;
  color: #333;
`;

const MetaInfo = styled.div`
  display: flex;
  gap: 20px;
  color: #666;
  font-size: 14px;
`;

const Content = styled.div`
  min-height: 300px;
  line-height: 1.8;
  color: #333;
  margin-bottom: 40px;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  border-top: 1px solid #ddd;
  padding-top: 30px;
`;

const Button = styled.button`
  padding: 10px 25px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: #fff;
  color: #333;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #f8f9fa;
  }
`;

const BoardDetail = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();

  const getTitle = () => {
    switch (type) {
      case 'review': return 'REVIEW';
      case 'event': return 'EVENT';
      case 'notice': return '공지사항';
      case 'qna': return '상품문의';
      default: return 'BOARD';
    }
  };

  // Mock data (실제로는 API 호출하여 가져와야 함)
  const post = {
    id,
    title: `${getTitle()} 게시글 제목입니다. ${id}`,
    author: '작성자',
    date: '2024-02-20',
    views: 123,
    content: '게시글 내용입니다. 여기에 상세 내용이 들어갑니다.\n줄바꿈 테스트\n내용이 길어질 수 있습니다.'
  };

  return (
    <>
      <SubVisual title={getTitle()} />
      <Container>
        <PostHeader>
          <Title>{post.title}</Title>
          <MetaInfo>
            <span>작성자: {post.author}</span>
            <span>작성일: {post.date}</span>
            <span>조회수: {post.views}</span>
          </MetaInfo>
        </PostHeader>
        <Content>
          {post.content.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </Content>
        <ButtonGroup>
          <Button onClick={() => navigate(`/board/${type}`)}>목록</Button>
          <Button onClick={() => alert('수정 기능은 준비 중입니다.')}>수정</Button>
          <Button onClick={() => alert('삭제 기능은 준비 중입니다.')}>삭제</Button>
        </ButtonGroup>
      </Container>
    </>
  );
};

export default BoardDetail;
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import SubVisual from '../components/SubVisual';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
`;

const BoardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const SearchBox = styled.div`
  display: flex;
  gap: 10px;
`;

const Select = styled.select`
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
`;

const Input = styled.input`
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 200px;
`;

const Button = styled.button`
  padding: 8px 16px;
  background-color: #333;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #555;
  }
`;

const WriteButton = styled(Button)`
  background-color: #007bff;

  &:hover {
    background-color: #0056b3;
  }
`;

const BoardTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;

  th, td {
    padding: 15px;
    text-align: center;
    border-bottom: 1px solid #ddd;
  }

  th {
    background-color: #f8f9fa;
    font-weight: 600;
    color: #333;
  }

  td {
    color: #555;
  }

  .title {
    text-align: left;
    width: 50%;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
      color: #007bff;
    }
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 40px;

  button {
    padding: 8px 12px;
    border: 1px solid #ddd;
    background-color: #fff;
    cursor: pointer;
    border-radius: 4px;

    &:hover {
      background-color: #f8f9fa;
    }

    &.active {
      background-color: #007bff;
      color: #fff;
      border-color: #007bff;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
`;

const BoardPage = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortType, setSortType] = useState('latest');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;

  const getTitle = () => {
    switch (type) {
      case 'review': return 'REVIEW';
      case 'event': return 'EVENT';
      case 'notice': return '공지사항';
      case 'qna': return '상품문의';
      default: return 'BOARD';
    }
  };

  const getBgImage = () => {
    switch (type) {
      case 'review': return 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop';
      case 'event': return 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070&auto=format&fit=crop';
      case 'notice': return 'https://images.unsplash.com/photo-1455849318743-b2233052fcff?q=80&w=2069&auto=format&fit=crop';
      case 'qna': return 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2070&auto=format&fit=crop';
      default: return 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop';
    }
  };

  useEffect(() => {
    // Mock data generation (35 items)
    const mockPosts = Array.from({ length: 35 }).map((_, i) => ({
      id: 35 - i,
      title: `${getTitle()} 게시글 제목입니다. ${35 - i}`,
      author: '작성자',
      date: `2024-02-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      views: Math.floor(Math.random() * 100)
    }));
    setPosts(mockPosts);
    setFilteredPosts(mockPosts);
    setCurrentPage(1);
  }, [type]);

  useEffect(() => {
    let result = [...posts];

    // Search filter
    if (searchTerm) {
      result = result.filter(post =>
        post.title.includes(searchTerm) || post.author.includes(searchTerm)
      );
    }

    // Sort
    if (sortType === 'latest') {
      result.sort((a, b) => b.id - a.id);
    } else if (sortType === 'views') {
      result.sort((a, b) => b.views - a.views);
    } else if (sortType === 'oldest') {
      result.sort((a, b) => a.id - b.id);
    }

    setFilteredPosts(result);
    setCurrentPage(1);
  }, [searchTerm, sortType, posts]);

  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <SubVisual title={getTitle()} bgImage={getBgImage()} />
      <Container>
        <BoardHeader>
          <SearchBox>
            <Select value={sortType} onChange={(e) => setSortType(e.target.value)}>
              <option value="latest">최신순</option>
              <option value="views">조회순</option>
              <option value="oldest">오래된순</option>
            </Select>
            <Input
              type="text"
              placeholder="검색어를 입력하세요"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button>검색</Button>
          </SearchBox>
          <WriteButton onClick={() => navigate(`/board/${type}/write`)}>글쓰기</WriteButton>
        </BoardHeader>

        <BoardTable>
          <thead>
            <tr>
              <th>번호</th>
              <th className="title">제목</th>
              <th>작성자</th>
              <th>작성일</th>
              <th>조회수</th>
            </tr>
          </thead>
          <tbody>
            {currentPosts.length > 0 ? (
              currentPosts.map(post => (
                <tr key={post.id}>
                  <td>{post.id}</td>
                  <td className="title" onClick={() => navigate(`/board/${type}/${post.id}`)}>
                    {post.title}
                  </td>
                  <td>{post.author}</td>
                  <td>{post.date}</td>
                  <td>{post.views}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ padding: '50px 0' }}>게시글이 없습니다.</td>
              </tr>
            )}
          </tbody>
        </BoardTable>

        <Pagination>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            이전
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={currentPage === i + 1 ? 'active' : ''}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            다음
          </button>
        </Pagination>
      </Container>
    </>
  );
};

export default BoardPage;
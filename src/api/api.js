// Mock API for Login and Signup

export const login = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'test@test.com' && password === '1234') {
        resolve({ success: true, message: '로그인 성공', user: { name: '테스트유저', email } });
      } else {
        reject({ success: false, message: '이메일 또는 비밀번호가 일치하지 않습니다.' });
      }
    }, 1000); // 1초 지연
  });
};

export const signup = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 간단한 유효성 검사 (이미 존재하는 이메일 등은 생략)
      if (userData.email && userData.password && userData.name) {
        resolve({ success: true, message: '회원가입 성공' });
      } else {
        reject({ success: false, message: '모든 정보를 입력해주세요.' });
      }
    }, 1000);
  });
};

import React, { useState } from 'react';

function ProfileCard(props) {
  // 좋아요 상태 관리
  const [likeCount, setLikeCount] = useState(0);
  
  // 좋아요 버튼 클릭 핸들러
  const handleLike = () => {
    setLikeCount(likeCount + 1);
  };

  return (
    <div className="profile-card">
      <div className="profile-info">
        <h2 className="name">{props.name}</h2>
        <p className="student-id">학번: {props.studentId}</p>
        <p className="major">전공: {props.major}</p>
        <p className="greeting">
          안녕하세요! React 컴포넌트를 배우고 있는 {props.name}입니다.
        </p>
      </div>
      
      <hr className="divider" />
      
      <div className="like-section">
        <button 
          className="like-button"
          onClick={handleLike}
        >
          👍 좋아요
        </button>
        <span className="like-count">좋아요 {likeCount}개</span>
      </div>
    </div>
  );
}

// 사용 예시를 위한 App 컴포넌트
function App() {
  return (
    <div className="app">
      <ProfileCard 
        name="홍길동"
        studentId="2025123456" 
        major="인공지능학과"
      />
    </div>
  );
}

export default App;

// CSS 스타일링
const styles = `
  .app {
    display: flex;
    justify-content: center;
    padding: 20px;
    background-color: #f5f5f5;
    min-height: 100vh;
  }

  .profile-card {
    background-color: white;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    padding: 30px;
    max-width: 400px;
    width: 100%;
    font-family: 'Arial', sans-serif;
  }

  .profile-info {
    text-align: center;
    margin-bottom: 20px;
  }

  .name {
    font-size: 28px;
    font-weight: bold;
    color: #333;
    margin: 0 0 15px 0;
  }

  .student-id, .major {
    font-size: 16px;
    color: #666;
    margin: 8px 0;
  }

  .greeting {
    font-size: 14px;
    color: #777;
    line-height: 1.6;
    margin: 20px 0 0 0;
  }

  .divider {
    border: none;
    border-top: 2px solid #eee;
    margin: 25px 0;
  }

  .like-section {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
  }

  .like-button {
    background-color: #4CAF50;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 25px;
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .like-button:hover {
    background-color: #45a049;
    transform: translateY(-1px);
  }

  .like-button:active {
    transform: translateY(0);
  }

  .like-count {
    font-size: 16px;
    color: #333;
    font-weight: 500;
  }
`;

// 스타일을 head에 추가
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}
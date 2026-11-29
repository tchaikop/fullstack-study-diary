import { useState, useEffect } from "react";

const defaultCurriculum = [
  { id: 1, title: "1. Java 기초 문법 및 객체지향 프로그래밍", isDone: true, date: "2026. 11. 27." },
  { id: 2, title: "2. MySQL & Oracle DB 설계 및 SQL 쿼리 실습", isDone: true, date: "2026. 11. 27." },
  { id: 3, title: "3. Spring Boot 컨트롤러 · JPA · 시큐리티 아키텍처", isDone: true, date: "2026. 11. 27." },
  { id: 4, title: "4. React 컴포넌트 · Props · useState 상태 관리", isDone: true, date: "2026. 11. 27." },
  { id: 5, title: "5. Linux 서버 운영 및 명령어 기초", isDone: false, date: "2026. 11. 29." },
  { id: 6, title: "6. AWS 클라우드 인프라 구축 및 서비스 배포", isDone: false, date: "2026. 11. 29." },
  { id: 7, title: "7. Python 기반 데이터 분석 및 시각화", isDone: false, date: "2026. 11. 29." },
  { id: 8, title: "8. 머신러닝 & 딥러닝 모델링 및 AI 응용", isDone: false, date: "2026. 11. 29." },
];

const CurriculumBox = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("tchaikop_curriculum");
    return saved ? JSON.parse(saved) : defaultCurriculum;
  });
  const [isOpen, setIsOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tchaikop_curriculum", JSON.stringify(items));
  }, [items]);

  // 새 공부 주제 추가
  const onCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newItem = {
      id: Date.now(),
      title: newTitle.trim(),
      isDone: false,
      date: new Date().toLocaleDateString(),
    };
    setItems([newItem, ...items]);
    setNewTitle("");
  };

  // 체크 완료 토글
  const onToggle = (targetId) => {
    setItems(
      items.map((item) =>
        item.id === targetId ? { ...item, isDone: !item.isDone } : item
      )
    );
  };

  // 항목 삭제
  const onDelete = (targetId) => {
    if (window.confirm("이 공부 주제를 삭제할까요?")) {
      setItems(items.filter((item) => item.id !== targetId));
    }
  };

  // 검색 필터링
  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const doneCount = items.filter((item) => item.isDone).length;
  const progress = items.length === 0 ? 0 : Math.round((doneCount / items.length) * 100);

  return (
    <section className="CurriculumBox">
      <div className="curriculum_top" onClick={() => setIsOpen(!isOpen)}>
        <div>
          <h3 className="curriculum_title">Tchaikop의 풀스택 웹앱 개발자 로드맵</h3>
          <span className="curriculum_stat">
            진도율: {doneCount} / {items.length} 완료 ({progress}%)
          </span>
        </div>
        <button type="button" className="curriculum_toggle_btn">
          {isOpen ? "접기 ▲" : "펼치기 ▼"}
        </button>
      </div>

      {isOpen && (
        <div className="curriculum_body">
          {/* 새 주제 추가 폼 */}
          <form className="curriculum_form" onSubmit={onCreate}>
            <input
              type="text"
              placeholder="새로운 공부 과목이나 복습 내용..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <button type="submit">추가</button>
          </form>

          {/* 검색 입력창 */}
          <input
            className="curriculum_search"
            type="text"
            placeholder="검색어를 입력하세요"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* 공부 목록 */}
          <ul className="curriculum_list">
            {filteredItems.map((item) => (
              <li
                key={item.id}
                className={`curriculum_item ${item.isDone ? "done" : ""}`}
              >
                <div className="item_left" onClick={() => onToggle(item.id)}>
                  <input
                    type="checkbox"
                    checked={item.isDone}
                    onChange={() => {}}
                  />
                  <span className="item_title">{item.title}</span>
                </div>
                <div className="item_right">
                  <span className="item_date">{item.date}</span>
                  <button
                    type="button"
                    className="item_del_btn"
                    onClick={() => onDelete(item.id)}
                  >
                    삭제
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

export default CurriculumBox;
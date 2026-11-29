import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import StudyItem from "./StudyItem";

const sortOptionList = [
  { value: "latest", name: "최신순" },
  { value: "oldest", name: "오래된순" },
];

const filterOptionList = [
  { value: "all", name: "전부다" },
  { value: "easy", name: "수월한 날 (1~2점)" },
  { value: "hard", name: "어려운 날 (4~5점)" },
];

const ITEMS_PER_PAGE = 3;

const StudyList = ({ data }) => {
  const navigate = useNavigate();
  const [sortType, setSortType] = useState("latest");
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // 월 이동, 정렬, 필터가 바뀔 때마다 1페이지로 초기화
  useEffect(() => {
    setCurrentPage(1);
  }, [data, sortType, filter]);

  const getProcessedStudyList = () => {
    const filterCallBack = (item) => {
      if (filter === "easy") {
        return Number(item.levelId) <= 2;
      } else {
        return Number(item.levelId) >= 4;
      }
    };

    const compare = (a, b) => {
      if (sortType === "latest") {
        return Number(b.date) - Number(a.date);
      } else {
        return Number(a.date) - Number(b.date);
      }
    };

    const filteredList =
      filter === "all" ? data : data.filter((item) => filterCallBack(item));
    const sortedList = [...filteredList].sort(compare);
    return sortedList;
  };

  const processedList = getProcessedStudyList();
  const totalPages = Math.ceil(processedList.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedList = processedList.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className="StudyList">
      <div className="menu_wrapper">
        <div className="left_col">
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            {sortOptionList.map((it, idx) => (
              <option key={idx} value={it.value}>
                {it.name}
              </option>
            ))}
          </select>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {filterOptionList.map((it, idx) => (
              <option key={idx} value={it.value}>
                {it.name}
              </option>
            ))}
          </select>
        </div>

        <div className="right_col">
          <Button
            type={"positive"}
            text={"새 공부 기록"}
            onClick={() => navigate("/new")}
          />
        </div>
      </div>

      <div className="list_wrapper">
        {paginatedList.length === 0 ? (
          <div className="empty_list">이 달에 기록된 공부 일기가 없습니다.</div>
        ) : (
          paginatedList.map((item) => <StudyItem key={item.id} {...item} />)
        )}
      </div>

      {/* 하단 페이징 바 (데이터가 4개 이상일 때만 표시) */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            type="button"
            className="page_btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            ◀
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
            (pageNum) => (
              <button
                key={pageNum}
                type="button"
                className={`page_btn ${
                  currentPage === pageNum ? "active" : ""
                }`}
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </button>
            )
          )}

          <button
            type="button"
            className="page_btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            ▶
          </button>
        </div>
      )}
    </div>
  );
};

export default StudyList;
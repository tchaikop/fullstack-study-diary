import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { levelList, getFormattedDate } from "./Util";
import Button from "./Button";

const Editor = ({ initData, onSubmit }) => {
  const navigate = useNavigate();
  const [state, setState] = useState({
    date: getFormattedDate(new Date()),
    levelId: 3,
    content: `[오늘의 학습 주제]\n[핵심 개념]\n1. \n2. \n\n[트러블슈팅 / 주의 포인트]\n- `,
  });

  useEffect(() => {
    if (initData) {
      setState({
        ...initData,
        date: getFormattedDate(new Date(parseInt(initData.date))),
      });
    }
  }, [initData]);

  const handleChangeDate = (e) => {
    setState({
      ...state,
      date: e.target.value,
    });
  };

  const handleChangeContent = (e) => {
    setState({
      ...state,
      content: e.target.value,
    });
  };

  const handleChangeLevel = (levelId) => {
    setState({
      ...state,
      levelId,
    });
  };

  const handleSubmit = () => {
    if (!state.content.trim()) {
      alert("공부한 내용을 입력해 주세요.");
      return;
    }
    onSubmit(state);
  };

  return (
    <div className="Editor">
      <div className="editor_section">
        <h4>공부한 날짜</h4>
        <div className="input_wrapper">
          <input type="date" value={state.date} onChange={handleChangeDate} />
        </div>
      </div>

      <div className="editor_section">
        <h4>오늘의 체감 난이도</h4>
        <div className="input_wrapper level_list_wrapper">
          {levelList.map((item) => {
            const isSelected = Number(state.levelId) === Number(item.levelId);
            return (
              <div
                key={item.levelId}
                className={`LevelItem ${isSelected ? "selected" : ""}`}
                style={{
                  backgroundColor: isSelected ? item.color : "#ececec",
                  color: isSelected ? "white" : "#334155",
                }}
                onClick={() => handleChangeLevel(item.levelId)}
              >
                <span className="level_emoji">{item.emoji}</span>
                <span className="level_name">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="editor_section">
        <h4>핵심 개념 및 트러블슈팅 기록</h4>
        <div className="input_wrapper">
          <textarea
            placeholder="오늘 배운 핵심 개념 2~3가지와 막혔던 에러 포인트를 정리해 보세요"
            value={state.content}
            onChange={handleChangeContent}
          />
        </div>
      </div>

      <div className="editor_section bottom_section">
        <Button text={"취소하기"} onClick={() => navigate(-1)} />
        <Button text={"작성 완료"} type={"positive"} onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default Editor;
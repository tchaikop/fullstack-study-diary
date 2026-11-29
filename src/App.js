import React, { useReducer, useRef, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import New from "./New";
import Diary from "./Diary";
import Edit from "./Edit";
import { mockData } from "./mockData";

export const StudyStateContext = React.createContext();
export const StudyDispatchContext = React.createContext();

function reducer(state, action) {
  let nextState;
  switch (action.type) {
    case "INIT": {
      return action.data;
    }
    case "CREATE": {
      nextState = [action.data, ...state];
      break;
    }
    case "UPDATE": {
      nextState = state.map((item) =>
        String(item.id) === String(action.data.id) ? { ...action.data } : item
      );
      break;
    }
    case "DELETE": {
      nextState = state.filter(
        (item) => String(item.id) !== String(action.targetId)
      );
      break;
    }
    default:
      return state;
  }
  localStorage.setItem("tchaikop_study_diary", JSON.stringify(nextState));
  return nextState;
}

function App() {
  const [data, dispatch] = useReducer(reducer, []);
  const idRef = useRef(11);

  useEffect(() => {
    const rawData = localStorage.getItem("tchaikop_study_diary");
    if (!rawData) {
      localStorage.setItem("tchaikop_study_diary", JSON.stringify(mockData));
      dispatch({ type: "INIT", data: mockData });
      return;
    }
    const localData = JSON.parse(rawData);
    if (localData.length === 0) {
      localStorage.setItem("tchaikop_study_diary", JSON.stringify(mockData));
      dispatch({ type: "INIT", data: mockData });
      return;
    }
    localData.sort((a, b) => Number(b.id) - Number(a.id));
    idRef.current = Number(localData[0].id) + 1;
    dispatch({ type: "INIT", data: localData });
  }, []);

  // 새 공부 기록 추가
  const onCreate = (date, content, levelId) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current,
        date: new Date(date).getTime(),
        content,
        levelId,
      },
    });
    idRef.current += 1;
  };

  // 공부 기록 수정
  const onUpdate = (targetId, date, content, levelId) => {
    dispatch({
      type: "UPDATE",
      data: {
        id: targetId,
        date: new Date(date).getTime(),
        content,
        levelId,
      },
    });
  };

  // 공부 기록 삭제
  const onDelete = (targetId) => {
    dispatch({
      type: "DELETE",
      targetId,
    });
  };

  return (
    <StudyStateContext.Provider value={data}>
      <StudyDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new" element={<New />} />
            <Route path="/diary/:id" element={<Diary />} />
            <Route path="/edit/:id" element={<Edit />} />
          </Routes>
        </div>
      </StudyDispatchContext.Provider>
    </StudyStateContext.Provider>
  );
}

export default App;
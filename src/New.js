import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StudyDispatchContext } from "./App";
import Header from "./Header";
import Button from "./Button";
import Editor from "./Editor";

const New = () => {
  const { onCreate } = useContext(StudyDispatchContext);
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const { date, content, levelId } = data;
    onCreate(date, content, levelId);
    navigate("/", { replace: true });
  };

  return (
    <div>
      <Header
        title={"새 공부 기록 쓰기"}
        leftChild={<Button text={"< 뒤로가기"} onClick={() => navigate(-1)} />}
      />
      <Editor onSubmit={onSubmit} />
    </div>
  );
};

export default New;
import { useContext, useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StudyStateContext, StudyDispatchContext } from "./App";
import Header from "./Header";
import Button from "./Button";
import Editor from "./Editor";

const Edit = () => {
  const { id } = useParams();
  const studyList = useContext(StudyStateContext);
  const { onUpdate, onDelete } = useContext(StudyDispatchContext);
  const navigate = useNavigate();
  const [data, setData] = useState();
  const isDeleting = useRef(false);

  useEffect(() => {
    if (isDeleting.current) return;

    const matchStudy = studyList.find((it) => String(it.id) === String(id));
    if (matchStudy) {
      setData(matchStudy);
    } else if (studyList.length > 0) {
      alert("존재하지 않는 공부 기록입니다.");
      navigate("/", { replace: true });
    }
  }, [id, studyList, navigate]);

  const onClickDelete = () => {
    if (window.confirm("이 공부 기록을 정말 삭제할까요? 복구되지 않습니다.")) {
      isDeleting.current = true;
      onDelete(id);
      alert("해당 글이 삭제되었습니다.");
      navigate("/", { replace: true });
    }
  };

  const onSubmit = (formData) => {
    if (window.confirm("공부 기록을 수정할까요?")) {
      const { date, content, levelId } = formData;
      onUpdate(id, date, content, levelId);
      alert("해당 글이 수정되었습니다.");
      navigate("/", { replace: true });
    }
  };

  if (!data) {
    return <div>기록을 불러오는 중입니다...</div>;
  }

  return (
    <div>
      <Header
        title={"공부 기록 수정하기"}
        leftChild={<Button text={"< 뒤로가기"} onClick={() => navigate(-1)} />}
        rightChild={
          <Button
            type={"negative"}
            text={"삭제하기"}
            onClick={onClickDelete}
          />
        }
      />
      <Editor initData={data} onSubmit={onSubmit} />
    </div>
  );
};

export default Edit;
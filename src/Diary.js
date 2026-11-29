import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StudyStateContext } from "./App";
import { getFormattedDate } from "./Util";
import Header from "./Header";
import Button from "./Button";
import Viewer from "./Viewer";

const Diary = () => {
  const { id } = useParams();
  const studyList = useContext(StudyStateContext);
  const navigate = useNavigate();
  const [data, setData] = useState();

  useEffect(() => {
    const matchStudy = studyList.find((it) => String(it.id) === String(id));
    if (matchStudy) {
      setData(matchStudy);
    } else if (studyList.length > 0) {
      alert("존재하지 않는 공부 기록입니다.");
      navigate("/", { replace: true });
    }
  }, [id, studyList, navigate]);

  if (!data) {
    return <div>기록을 불러오는 중입니다...</div>;
  }

  const { date, levelId, content } = data;
  const title = `${getFormattedDate(new Date(Number(date)))} 학습 기록`;

  return (
    <div>
      <Header
        title={title}
        leftChild={<Button text={"< 뒤로가기"} onClick={() => navigate(-1)} />}
        rightChild={
          <Button text={"수정하기"} onClick={() => navigate(`/edit/${id}`)} />
        }
      />
      <Viewer content={content} levelId={levelId} />
    </div>
  );
};

export default Diary;
import { useNavigate } from "react-router-dom";
import { getLevelData } from "./Util";
import Button from "./Button";

const StudyItem = ({ id, levelId, content, date }) => {
  const navigate = useNavigate();
  const levelInfo = getLevelData(levelId);

  const goDetail = () => {
    navigate(`/diary/${id}`);
  };

  const goEdit = () => {
    navigate(`/edit/${id}`);
  };

  return (
    <div className="StudyItem">
      <div
        onClick={goDetail}
        className="level_img_wrapper"
        style={{ backgroundColor: levelInfo ? levelInfo.color : "#ececec" }}
      >
        <span className="level_emoji">{levelInfo ? levelInfo.emoji : "📝"}</span>
        <span className="level_label">{levelInfo ? levelInfo.name : ""}</span>
      </div>

      <div onClick={goDetail} className="info_wrapper">
        <div className="study_date">
          {new Date(Number(date)).toLocaleDateString()}
        </div>
        <div className="study_content_preview">
          {content.slice(0, 80)}...
        </div>
      </div>

      <div className="btn_wrapper">
        <Button onClick={goEdit} text={"수정하기"} />
      </div>
    </div>
  );
};

export default StudyItem;
import { getLevelData } from "./Util";

const Viewer = ({ content, levelId }) => {
  const levelInfo = getLevelData(levelId);

  return (
    <div className="Viewer">
      <section>
        <h4>오늘의 체감 난이도</h4>
        <div
          className="level_img_wrapper"
          style={{ backgroundColor: levelInfo ? levelInfo.color : "#ececec" }}
        >
          <span className="level_emoji">{levelInfo ? levelInfo.emoji : "📝"}</span>
          <div className="level_descript">{levelInfo ? levelInfo.name : ""}</div>
        </div>
      </section>

      <section>
        <h4>핵심 개념 & 트러블슈팅 노트</h4>
        <div className="content_wrapper">
          <p>{content}</p>
        </div>
      </section>
    </div>
  );
};

export default Viewer;
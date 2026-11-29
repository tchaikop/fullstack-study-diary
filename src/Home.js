import { useState, useContext, useEffect } from "react";
import { StudyStateContext } from "./App";
import Header from "./Header";
import Button from "./Button";
import CurriculumBox from "./CurriculumBox";
import StudyList from "./StudyList";

const Home = () => {
  const studyList = useContext(StudyStateContext);
  const [pivotDate, setPivotDate] = useState(new Date());
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (studyList.length >= 1) {
      const firstDay = new Date(
        pivotDate.getFullYear(),
        pivotDate.getMonth(),
        1
      ).getTime();

      const lastDay = new Date(
        pivotDate.getFullYear(),
        pivotDate.getMonth() + 1,
        0,
        23,
        59,
        59
      ).getTime();

      setFilteredData(
        studyList.filter((item) => firstDay <= item.date && item.date <= lastDay)
      );
    } else {
      setFilteredData([]);
    }
  }, [studyList, pivotDate]);

  const headerTitle = `${pivotDate.getFullYear()}년 ${
    pivotDate.getMonth() + 1
  }월`;

  const onIncreaseMonth = () => {
    setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1));
  };

  const onDecreaseMonth = () => {
    setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1));
  };

  return (
    <div>
      <CurriculumBox />
      <Header
        title={headerTitle}
        leftChild={<Button text={"<"} onClick={onDecreaseMonth} />}
        rightChild={<Button text={">"} onClick={onIncreaseMonth} />}
      />
      <StudyList data={filteredData} />
    </div>
  );
};

export default Home;
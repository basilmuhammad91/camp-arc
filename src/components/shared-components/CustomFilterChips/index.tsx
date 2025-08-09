import React from "react";
import { Flex, Tag } from "antd";
import "./CustomFilterChips.css";
import { useDispatch, useSelector } from "react-redux";
import { setFilterChipValue } from "../../../redux/slices/FilterSlice";

interface filterChipsProps {
  filterArray?: string[];
  onClickFunc?: () => void;
}

const CustomFilterChips: React.FC<filterChipsProps> = ({
  filterArray,
  onClickFunc,
}) => {
  // const names = ["All", "Active", "Inactive"]
  const dispatch = useDispatch();
  const filterChipValue = useSelector((state: any) => state.filter.filterChip);
  const onClickFilterChips = (values: any) => {
    console.log("chipValue===", values);
    dispatch(setFilterChipValue(values));
  };
  return (
    <Flex justify="center" align="center" wrap="wrap" gap={"small"} >
      {filterArray?.map((name, index) => (
        <Tag.CheckableTag
          key={index}
          className="chipTags"
          checked={filterChipValue === name}
          onChange={() => onClickFilterChips(name)}
        >
          {name}
        </Tag.CheckableTag>
      ))}
    </Flex>
  );
};

export default CustomFilterChips;

import React from "react";
import { Flex, Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setfilterUserData } from "../../redux/slices/FilterSlice";


interface filterChipsProps {
  chipsArray?: string[];
  onClickFunc?: () => void;
}

const FilterChips: React.FC<filterChipsProps> = ({
  chipsArray,
  onClickFunc,
}) => {
  const dispatch = useDispatch();
  const filterChipValue = useSelector((state: any) => state.filter.filterUserData);

  const onClickFilterChips = (values: any) => {
    console.log("chipValue===", values);
    const newFilterValue = filterChipValue === values ? null : values;
    console.log(newFilterValue,"newFilterValue")
    dispatch(setfilterUserData(newFilterValue));
  };

  return (

    <Flex justify="center" align="center" wrap="wrap" gap={"small"}>
      {chipsArray?.map((name, index) => (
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

export default FilterChips;

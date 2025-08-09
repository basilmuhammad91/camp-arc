import { SearchOutlined } from '@ant-design/icons';
import { Button, Flex, Input, Space } from 'antd';
import React from 'react'
import { BsFilter } from 'react-icons/bs';
import { useDispatch, useSelector } from "react-redux";
import { setfilterDrawerOpen } from '../../redux/slices/FilterDrawerSlice';
interface FilterProps{
  searchField: boolean;
  filterField: boolean;
  searchHandleFunc?:  (e?: React.ChangeEvent<HTMLInputElement>) => void;
  searchPlaceholder?: string
}
const FilterWidget: React.FC<FilterProps> = ({searchField, filterField, searchHandleFunc, searchPlaceholder=""}) => {
  const dispatch = useDispatch();
  const showDrawer = () => {
    dispatch(setfilterDrawerOpen(true))
   
     };
     const inputData = useSelector((state: any) => state.InputData.InputData);
  return (
    <>
      <Space>
            {searchField ? (
              <Input
                size="large"
                placeholder={`Search ${searchPlaceholder}`}
                prefix={<SearchOutlined style={{ color: "grey" }} />}
                className="tableSearchField"
                onChange={searchHandleFunc}
                value={inputData}
              />
            ) : null}
            {filterField ? (
              <Button className="tableFilterBtn" onClick={showDrawer}>
                <Flex align="center" gap="small">
                  <BsFilter size={20} />
                  Filter
                </Flex>
              </Button>
            ) : null}
          </Space>
    </>
  )
}

export default FilterWidget
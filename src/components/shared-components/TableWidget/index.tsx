import React from "react";
import { Flex, Input, Space, Table,Drawer,Form,Select,Divider,Row,Col } from "antd";
import { ColumnType, TablePaginationConfig } from "antd/es/table";
import "./TableWidget.css";
import FilterWidget from "../../FilterWidget";
import CustomFilterChips from "../CustomFilterChips";
import FilterChips from "../../Chips/FilterChips";
// import CustomButton from "../CustomButton";
// import { FaFilter } from "react-icons/fa";
// import { useSelector } from "react-redux";

// Define the props interface
interface TableProps {
  searchField?: boolean;
  filterField?: boolean;
  chipsField?: boolean;
  dataSource: {}[];
  columns: ColumnType<{[key:string]: any}>[];
  xScroll?: number;
  tableHeading?: string;
  loading?: boolean;
  chipFiltersName?: string[];
  pagination?:false | TablePaginationConfig | undefined;
  searchHandleFunc?: (e?: React.ChangeEvent<HTMLInputElement>) => void;
  getRowClassName?:any;
  searchPlaceholder?:string;
  userFilter?:any,
  userChips?: boolean;
  
}

const TableWidget: React.FC<TableProps> = ({
  searchField,
  filterField,
  dataSource,
  columns,
  xScroll,
  tableHeading,
  loading,
  chipsField,
  chipFiltersName,
  pagination,
  searchHandleFunc,
  getRowClassName,
  searchPlaceholder,
  userFilter,
  userChips
  
}) => {
  
  const [filteredData, setFilteredData] = React.useState<{}[]>([]);

  React.useEffect(() => {
    setFilteredData(dataSource);
  }, [dataSource]);

  return (
    <div className="tableWidgetMainDiv">
      <Flex
        justify="space-between"
        align="center"
        gap="middle"
        className="tableHeadBar"
      >
       <>
        {
          tableHeading?(
            <div className="dashboardWidgetHeading">{tableHeading}</div>
          ):null
        }
       </>
        
        <div>
          {
            userChips?
            (
             <>
               {userChips && <FilterChips chipsArray={userFilter}/>}
             </>
            ):null
          }
        </div>
    
        {searchField || filterField || chipsField  ? (
          <>
          
          <Flex wrap="wrap" gap="small" justify="center">
            
            <FilterWidget
              searchField={searchField ? true : false}
              filterField={filterField ? true : false}
              searchHandleFunc={searchHandleFunc}
              searchPlaceholder={searchPlaceholder}
            />
            {chipsField && <CustomFilterChips filterArray={chipFiltersName} />}
            
          </Flex>
          </>
        ) : null}
      </Flex>



 
      <br />

      <Table
        dataSource={filteredData}
        columns={columns}
        scroll={{ x: xScroll }}
        size="small"
        className="mainTable"
        loading={loading}
        pagination={pagination}
        rowClassName={getRowClassName}
      
        
      />
    </div>
  );
};

export default TableWidget;

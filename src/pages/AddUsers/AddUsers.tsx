import React, { useEffect } from "react";
import TableWidget from "../../components/shared-components/TableWidget";
import { Flex, Space, Tag } from "antd";
import { GoDotFill } from "react-icons/go";
import CustomButton from "../../components/shared-components/CustomButton";
import PageHeader from "../../components/PageHeader";
import { useSelector } from "react-redux";
import { setLoading } from "../../redux/slices/LoadingSlice";
import { statusColors, statusDotColors } from "../../utils/StatusUtils";
import { setFilterChipValue, setfilterUserData } from "../../redux/slices/FilterSlice";
import { PlusOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { handleSearch } from "../../utils/FilterUtils";
import "./AddUsers.css";
import {
  setAllRbacUsers,
  setSelectedUser,
  setUserAction,
} from "../../redux/slices/UserSlice";
import { setOpenUserAddEditModal } from "../../redux/slices/ModalSlice";
import AddEditUserModal from "./components/AddEditUserModal";
import UserService from "../../services/UserService";
import GetHelpService from "../../services/GetHelpService";
import { FaRegEdit } from "react-icons/fa";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import { ColumnType } from "antd/es/table";
import { setfilterDrawerOpen } from "../../redux/slices/FilterDrawerSlice";
import FilterDrawer from "./components/OpenDrawer/OpenDrawer";
import { setfilterChipsData } from "../../redux/slices/FilterChipsSlice";
import { setInputData } from "../../redux/slices/SearchFilterSlice";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import { useLocation } from "react-router-dom";
import { getAllRbacUsers, getGroupList } from "../../redux/actions/UserActions";
import { notAvailable } from "../../utils/CommonUtils";
import DateUtils from "../../utils/DateUtils";
import PermissionWrapper from "../../auth/PermissionWrapper";
import { setActiveMenus } from "../../redux/slices/NavigationSlice";

export interface MyData {
  ID: number;
  FullName: string;
  FirstName: string;
  LastName: string;
  Email: string;
  isActive: boolean;
  IsSystemGenerated: boolean;
  GroupName: string;
  AzObjectId: any
}

// interface MyColumn {
//   title: string;
//   dataIndex?: keyof MyData;
//   className?: string;
//   render?: (record: MyData) => React.ReactNode;
// }

const AddUsers = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const filterNames = ["All", "Active", "Inactive"];
  const filterArray=["All", "Active", "Inactive"];
  const [width, setWidth] = React.useState(window.innerWidth);
  const [filteredData, setFilteredData] = React.useState<{}[]>([]);
  const [AllData, setAllData] = React.useState<{}[]>([]);
  const allRbacUsers = useSelector((state: any) => state.user.allRbacUsers);
  console.log(allRbacUsers, "allRbacUsers")
  const filterChipValue = useSelector((state: any) => state.filter.filterChip);
console.log(filterChipValue,"filterChipValue")
  const loading = useSelector((state: any) => state.loading.loading);
  const getGroups = useSelector((state: any) => state.user.GroupList);
  console.log(getGroups,"getGroups")
  let data=[];
  if(getGroups){
    data=getGroups?.map((item:any)=>(
      {
        GroupName:item.GroupName
      }
    ))
  }
  console.log(data,"data")
  const contractTypeColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Full Name",
      className: "tableCol",
      render: (record: MyData) => (
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            className={record?.AzObjectId === null ? "row-expired" : ""}
          ></div>

          <b className="pageText" style={{paddingLeft:'5px'}}>{record.FullName}</b>
        </div>
      ),
      fixed: width > 800 ? "left" : undefined,
      sorter: (a, b) => a.FullName.length - b.FullName.length,

    },
    // {
    //   title: "Last Name",
    //   className: "tableCol",
    //   render: (record: MyData) => <>{record.LastName}</>,
    // },
    {
      title: "Email",
      className: "tableCol",
      render: (record: MyData) => (
        <>{record.Email ? record.Email : "Not Available"}</>
      ),
      sorter: (a, b) => a.Email?.length - b.Email?.length,
      width: "20rem",
    },
    {
      title: "Permission",
      className: "tableCol",
      render: (record: MyData) => (
        <>{record.GroupName ? record.GroupName : "Not Available"}</>
      ),
      sorter: (a, b) => a.GroupName?.length - b.GroupName?.length,
    },


    {
      title: "Created",
      render: (record) => (
        <>
          <span>{notAvailable(record.createdBy)}</span>
          <br />
          <span>{notAvailable(DateUtils.getDate(record.created))}</span>
        </>
        // <Space direction="vertical">
        //   {notAvailable(record.createdBy)}
        //   {notAvailable(DateUtils.getDate(record.created))}
        // </Space>
      ),
      className: "tableCol",
      sorter: (a, b) => a.createdBy.localeCompare(b.createdBy),
    },
    {
      title: "Modified",
      className: "tableCol",
      key: "modifiedBy",
      render: (record) => (
        <>
          <span>{notAvailable(record.modifiedBy)}</span>
          <br />
          <span>{DateUtils.getDate(record.modified)}</span>
        </>
      ),
      sorter: (a, b) => a.modifiedBy.localeCompare(b.modifiedBy),
    },
    // {
    //   title: "System Generated",
    //   className: "tableCol",
    //   render: (record: MyData) => (
    //     <Tag
    //       color={statusColors(record.IsSystemGenerated)}
    //       className="statusTag"
    //     >
    //       {/* <GoDotFill color={statusDotColors(record.IsSystemGenerated)} />{" "} */}
    //       {record.IsSystemGenerated ? "Yes" : "No"}
    //     </Tag>
    //   ),
    //   sorter: (a, b) => a.IsSystemGenerated - b.IsSystemGenerated,
    // },
    {
      title: "Status",
      className: "tableCol",
      render: (record) => (
        <Tag color={statusColors(record.Inactive)} className="statusTag">
          {/* <GoDotFill color={statusDotColors(record.Inactive)} />{" "} */}
          {record.Inactive ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "",
      className: "tableCol",
      render: (record: MyData) => (
        <PermissionWrapper Scode="muse_01" rightsName="Edit">
          <Flex justify="end">
            <CustomButton
              buttonTip="Edit"
              icon={<FaRegEdit size={21} />}
              outlineBtn={true}
              onClickFunc={() => onClickEdit(record)}
            />
          </Flex>
        </PermissionWrapper>
      ),
      fixed: width > 800 ? "right" : undefined,
    },
  ];

  const onClickAddNew = () => {
    dispatch(setUserAction("add"));
    dispatch(setOpenUserAddEditModal(true));
  };

  const onClickEdit = async (record: MyData) => {
    const response = await new UserService().updateRbacUsersData(record.ID);
    console.log(response?.data, "response");
    console.log(record, "record");
    dispatch(setUserAction("edit"));
    dispatch(setOpenUserAddEditModal(true));
    dispatch(setSelectedUser(response?.data));
  };
  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );
  const ChipsList = useSelector(
    (state: any) => state.FilterChips.filterChipsData
  );
  const filteruserValue = useSelector((state: any) => state.filter.filterUserData);
  console.log(filteruserValue,"filteruserValue")
  const getUsers = useSelector((state: any) => state.user.GetUsers);
  console.log(getUsers);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(setLoading(true));
        const data = await new GetHelpService().getHelpData(
          "RBACUsersList",
          {}
        );
        console.log(data?.data?.value, "data");

        if (data?.status === 200) {
          // const allData = data?.data?.value || [];
          const formattedData = data?.data?.value?.map((item: any) => ({
            ...item,
            CreatedDate: DateUtils.getDate(item?.CreatedDate),
            ModifiedDate: DateUtils.getDate(item?.ModifiedDate),
          }));
          dispatch(setAllRbacUsers(formattedData));
          setFilteredData(formattedData);
          setAllData(formattedData);
        }

        dispatch(setLoading(false));
      } catch (error) {
        console.error("Error fetching data:", error);
        dispatch(setLoading(false));
      }
    };

    fetchData();
  }, []);

  // useEffect(() => {
  //   const filterData = () => {
  //     if (filterChipValue !== "All") {
  //       const filterStatus = allRbacUsers?.filter(
  //         (obj: any) =>
  //           obj.Inactive === (filterChipValue === "Active" ? true : false)
  //       );
  //       console.log(filterStatus, "filter");
  //       dispatch(setfilterChipsData(filterStatus));
  //       setFilteredData(filterStatus);
  //       dispatch(setInputData(""));

  //       console.log(filterStatus, "filterStatus");
  //     } 

  //     if (filteruserValue !== null) {
  //       const filteruserStatus =allRbacUsers?.filter(
  //         (obj: any) => obj?.GroupName === filteruserValue
  //       );
  //       dispatch(setfilterChipsData(filteruserStatus));
  //       setFilteredData(filteruserStatus);
  //       dispatch(setInputData(""));
  //     }
  //     else {
  //       setFilteredData(allRbacUsers);
  //       dispatch(setfilterChipsData(AllData));
  //       dispatch(setAllRbacUsers(allRbacUsers));
  //     }
  //   };

  //   filterData();
  // }, [filterChipValue, allRbacUsers]);
  useEffect(() => {
    setFilteredData(allRbacUsers);
  }, [allRbacUsers]);
  useEffect(() => {
    const filterData = () => {
      let filteredStatus = allRbacUsers;
  
      if (filteruserValue !== null && filterChipValue !== "All") {
        filteredStatus = allRbacUsers?.filter((obj: any) =>
          obj?.GroupName === filteruserValue &&
          obj?.Inactive === (filterChipValue === "Active" ? true : false)
        );
        console.log("aaaaaaaaaaaaaaaa")
      } 

      else if (filterChipValue !== "All") {
        console.log("areesha")
        filteredStatus = allRbacUsers?.filter(
                  (obj: any) =>
                    obj?.Inactive === (filterChipValue === "Active" ? true : false)
                );
        console.log(filteredStatus,"filteredStatus")
      }

       else if (filteruserValue !== null) {
        filteredStatus = allRbacUsers?.filter(
          (obj: any) => obj?.GroupName === filteruserValue
        );
        console.log("iqra")
      }
  
      if (filteruserValue === null && filterChipValue === "All") {
        setFilteredData(allRbacUsers);
        // dispatch(setfilterChipsData(AllData));
        dispatch(setAllRbacUsers(allRbacUsers));
        
      }

      else {
        dispatch(setfilterChipsData(filteredStatus));
        setFilteredData(filteredStatus);
        dispatch(setInputData(""));
      }
    };
  
    filterData();
}, [filterChipValue, filteruserValue, allRbacUsers]);

  console.log("allRbacUsers",allRbacUsers)
 

  useEffect(() => {
    dispatch(setActiveMenus(4))
    dispatch(getAllRbacUsers());
    return () => {
      dispatch(setFilterChipValue("All"));
    };
  }, []);

  useEffect(() => {
    const handleResizeWindow = () => {
      console.log("inner width===", window.innerWidth);
      return setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResizeWindow);
    return () => {
      window.removeEventListener("resize", handleResizeWindow);
      dispatch(setfilterDrawerOpen(false));
      dispatch(setfilterChipsData([]));
    };
  }, []);
  useEffect(() => {
    const data = [
      { path: "/", label: "Dashboard" },
      { path: location.pathname, label: "Users" },
    ];
    dispatch(setSingleListData(data));
  }, [location]);
  useEffect(() => {
    dispatch(getGroupList({ name: "groupList", filters: {} }));
    dispatch(setfilterUserData(null));
  }, []);

  return (
    <div className="componentMainDiv">
      <AddEditUserModal />
      <Breadcrumb breadcrumbs={trackingSingleData} />
      <PageHeader pageHeading="Users">
        <PermissionWrapper Scode="muse_01" rightsName="Add">
          <CustomButton
            icon={<PlusOutlined />}
            btnName="Add"
            onClickFunc={onClickAddNew}
          />
        </PermissionWrapper>
      </PageHeader>
      
      <FilterDrawer />
      {/* <FilterChips filterArray={data?.map((item:any)=>item.GroupName)}/> */}
      <TableWidget
        loading={loading}
        dataSource={filteredData}
        columns={contractTypeColumn}
        xScroll={1500}
        searchField={true}
        chipsField={true}
        filterField={true}
        searchHandleFunc={(values) =>
          handleSearch(
            values,
            setFilteredData,
            ChipsList.length > 0 ? ChipsList : allRbacUsers,
            dispatch
          )
        }
        userChips={true}
        chipFiltersName={filterNames}
        userFilter={data?.map((item:any)=>item.GroupName)}
        getRowClassName={false}
      />
    </div>
  );
};

export default AddUsers;

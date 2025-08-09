import React, { useEffect } from "react";
import TableWidget from "../../components/shared-components/TableWidget";
import PageHeader from "../../components/PageHeader";
import CustomButton from "../../components/shared-components/CustomButton";
import { LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { setLoading } from "../../redux/slices/LoadingSlice";
import RegionService from "../../services/RegionService";
import { setLoginState } from "../../redux/slices/LoginSignupSlice";
import { useSelector } from "react-redux";
import { handleSearch } from "../../utils/FilterUtils";
import DateUtils from "../../utils/DateUtils";
import { setAllRegionList } from "../../redux/slices/RegionSlice";
import { notAvailable } from "../../utils/CommonUtils";
import { setSelectedUser, setUserAction } from "../../redux/slices/UserSlice";
import { setOpenUserAddEditModal } from "../../redux/slices/ModalSlice";
import AddEditRegionModal from "./components/AddEntityModal/index";
import { Flex } from "antd";
import { MdDeleteOutline } from "react-icons/md";
import { deleteRegionById } from "../../redux/actions/RegionActions";
import GetHelpService from "../../services/GetHelpService";
import { FaRegEdit } from "react-icons/fa";
import { title } from "process";
import {
  getMasterList,
  getSingleEntityRecord,
} from "../../redux/actions/MasterActions";
import { TableProps } from "antd";
import { ColumnType } from "antd/es/table";
import { setfilterDrawerOpen } from "../../redux/slices/FilterDrawerSlice";
import FilterDrawer from "./components/OpenDrawer/OpenDrawer";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import { useLocation } from "react-router-dom";
import PermissionWrapper from "../../auth/PermissionWrapper";
import { setActiveMenus } from "../../redux/slices/NavigationSlice";
export interface MyData {
  id: number;
  entityName: string;
  market: string;
  region: string;
  entityID: any;
}

interface MyColumn {
  title: string;
  dataIndex?: keyof MyData;
  className?: string;
  render?: (record: MyData) => React.ReactNode;
}

const Entity = () => {
  const dispatch = useAppDispatch();
  const loading = useSelector((state: any) => state.master.isLoading);
  const [filteredData, setFilteredData] = React.useState<{}[]>([]);
  const MasterListData = useSelector(
    (state: any) => state.master.masterListData
  );
  console.log(MasterListData, "MasterListData");
  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );

  const location = useLocation();

  const addEntityColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Id",
      className: "tableCol tab-column",
      render: (record) => <b className="pageText">{record.id}</b>,
      sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
    },
    {
      title: "Entity Id",
      className: "tableCol",
      render: (record) => <span>{record.entityID}</span>,
      sorter: (a, b) => a.entityID.localeCompare(b.entityID),
    },
    {
      title: "Entity Name",
      className: "tableCol",
      render: (record) => (
        <>
          <span>{record?.entityName}</span>
          <br />
        </>
      ),
      sorter: (a, b) => a.entityName.localeCompare(b.entityName),
    },
    {
      title: "Region",
      className: "tableCol",
      render: (record) => (
        <>
          <span>{record?.region}</span>
          <br />
        </>
      ),
      sorter: (a, b) => a.region.localeCompare(b.region),
    },
    {
      title: "Market",
      className: "tableCol",

      render: (record) => (
        <>
          <span>{record?.market}</span>
          <br />
        </>
      ),
      sorter: (a, b) => a.market.localeCompare(b.market),
    },
    {
      title: "",
      className: "tableCol",
      render: (record) => (
        <Flex gap="small" justify="end">
          <PermissionWrapper Scode="mset_04" rightsName="Edit">
            <CustomButton
              buttonTip="Edit"
              icon={<FaRegEdit size={21} />}
              outlineBtn={true}
              onClickFunc={() => onClickEdit(record)}
            />
          </PermissionWrapper>
        </Flex>
      ),
    },
  ];

  const onClickAddNew = () => {
    dispatch(setUserAction("add"));
    dispatch(setOpenUserAddEditModal(true));
  };

  const onClickEdit = (record: MyData) => {
    dispatch(setUserAction("edit"));
    dispatch(setOpenUserAddEditModal(true));
    dispatch(getSingleEntityRecord(record?.id));
    dispatch(setSelectedUser(record));
  };

  const onClickDelete = (record: MyData) => {
    dispatch(deleteRegionById(record.id));
    dispatch(setSelectedUser(record));
  };

  useEffect(() => {
    setFilteredData(MasterListData);
  }, [MasterListData]);

  useEffect(() => {
    dispatch(setActiveMenus(3))
    dispatch(getMasterList({ name: "entityMasterList", filters: {} }));
    return () => {
      dispatch(setUserAction(null));
      dispatch(setOpenUserAddEditModal(false));
      dispatch(setSelectedUser({}));
      dispatch(setfilterDrawerOpen(false));
    };
  }, []);
  useEffect(() => {
    const data = [
      { path: "/", label: "Dashboard" },
      { path: location.pathname, label: "Entity" },
    ];
    dispatch(setSingleListData(data));
  }, [location]);
  const inputData = useSelector((state: any) => state.InputData.InputData);
  return (
    <>
      <div className="componentMainDiv">
        <AddEditRegionModal />
        <Breadcrumb breadcrumbs={trackingSingleData} />
        <PageHeader pageHeading="Entity">
          <PermissionWrapper Scode="mset_04" rightsName="Add">
            <CustomButton
              icon={<PlusOutlined />}
              btnName="Add"
              onClickFunc={onClickAddNew}
            />
          </PermissionWrapper>
        </PageHeader>
        <FilterDrawer />
        <TableWidget
          loading={loading}
          dataSource={filteredData}
          columns={addEntityColumn}
          filterField={true}
          xScroll={900}
          searchField={true}
          chipsField={true}
          searchHandleFunc={(values) =>
            handleSearch(values, setFilteredData, MasterListData, dispatch)
          }
          getRowClassName={false}
          //   chipFiltersName={filterNames}
          // onChange={onChange}
        />
      </div>
    </>
  );
};

export default Entity;

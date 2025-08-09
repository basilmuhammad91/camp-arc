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
import {
  setOpenConfirmModal,
  setOpenDeleteModal,
  setOpenUserAddEditModal,
} from "../../redux/slices/ModalSlice";
import AddEditRegionModal from "./components/AddEditRegionModal";
import { Flex } from "antd";
import { MdDeleteOutline } from "react-icons/md";
import { deleteRegionById } from "../../redux/actions/RegionActions";
import GetHelpService from "../../services/GetHelpService";
import { FaRegEdit } from "react-icons/fa";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import { setfilterDrawerOpen } from "../../redux/slices/FilterDrawerSlice";
import FilterDrawer from "./components/OpenDrawer/OpenDrawer";
import { ColumnType } from "antd/es/table";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import { useLocation } from "react-router-dom";
import ConfirmModal from "../../components/ConfirmModal";
import DeleteModal from "../../components/DeleteModal";
import PermissionWrapper from "../../auth/PermissionWrapper";
import { setActiveMenus } from "../../redux/slices/NavigationSlice";
export interface MyData {
  id: number;
  title: string;
  created: string;
  createdBy: string;
  modified: string;
  modifiedBy: string;
}

interface MyColumn {
  title: string;
  dataIndex?: keyof MyData;
  className?: string;
  render?: (record: MyData) => React.ReactNode;
}

const Regions = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const loading = useSelector((state: any) => state.loading.loading);
  const [filteredData, setFilteredData] = React.useState<{}[]>([]);
  const allRegionList = useSelector((state: any) => state.region.allRegionList);
  const isDeleteLoading = useSelector(
    (state: any) => state.region.isDeleteLoading
  );
  const [DeleteRecord, setDeleteRecord] = React.useState<MyData | {}>({});
  const selectedUser = useSelector((state: any) => state.user.selectedUser);
  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );

  const regionColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Id",
      className: "tableCol tab-column",
      //  dataIndex:'id',
      render: (record) => <b className="pageText">{record.id}</b>,
      sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
    },
    {
      title: "Name",
      className: "tableCol",
      render: (record: MyData) => <span>{record.title}</span>,
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: "Created",
      className: "tableCol",
      render: (record: MyData) => (
        <>
          <span>{notAvailable(record.createdBy)}</span>
          <br />
          <span>{DateUtils.getDate(record.created)}</span>
          {/* <span>
            {record.created
              ? DateUtils.getDatetime(record.created)
              : "Not Available"}
          </span> */}
        </>
      ),
      sorter: (a, b) => a.createdBy.localeCompare(b.createdBy),
    },
    {
      title: "Modified",
      className: "tableCol",
      render: (record: MyData) => (
        <>
          <span>{notAvailable(record.modifiedBy)}</span>
          <br />
          <span>{DateUtils.getDate(record.modified)}</span>
          {/* <span>
            {record.modified
              ? DateUtils.getDatetime(record.modified)
              : "Not Available"}
          </span> */}
        </>
      ),
      sorter: (a, b) => a.modifiedBy.localeCompare(b.modifiedBy),
    },
    {
      title: "",
      className: "tableCol",
      render: (record: MyData) => (
        <Flex gap="small" justify="end">
          <PermissionWrapper Scode="mset_03" rightsName="Edit">
            <CustomButton
              buttonTip="Edit"
              icon={<FaRegEdit size={21} />}
              outlineBtn={true}
              onClickFunc={() => onClickEdit(record)}
            />
          </PermissionWrapper>
          <PermissionWrapper Scode="mset_03" rightsName="Delete">
            <CustomButton
              icon={
                record.id === selectedUser.id && isDeleteLoading ? (
                  <LoadingOutlined spin />
                ) : (
                  <MdDeleteOutline size={21} />
                )
              }
              buttonTip="Delete"
              outlineBtn={true}
              onClickFunc={() =>
                isDeleteLoading ? null : onClickDelete(record)
              }
              // loading={record.id === selectedUser.id ? isDeleteLoading : false}
            />
          </PermissionWrapper>
        </Flex>
      ),
    },
  ];

  const fetchRegions = async () => {
    dispatch(setLoading(true));
    const data = await new GetHelpService().getHelpData("regionList", {});
    if (data?.status === 200) {
      const formattedData = data?.data?.value.map((item: any) => ({
        ...item,
        created: DateUtils.getDate(item?.created),
        modified: DateUtils.getDate(item?.modified),
      }));
      dispatch(setAllRegionList(formattedData));
      dispatch(setLoading(false));
    } else {
      dispatch(setLoading(false));
    }
  };

  const onClickAddNew = () => {
    dispatch(setUserAction("add"));
    dispatch(setOpenUserAddEditModal(true));
  };

  const onClickEdit = (record: MyData) => {
    dispatch(setUserAction("edit"));
    dispatch(setOpenUserAddEditModal(true));
    dispatch(setSelectedUser(record));
  };

  // const onClickDelete = (record: MyData) => {
  //   dispatch(deleteRegionById(record.id));
  //   dispatch(setSelectedUser(record));
  // };
  const onClickDelete = (record: MyData) => {
    dispatch(setOpenConfirmModal(true));
    setDeleteRecord(record);
  };
  const deleteRecord = () => {
    if ("id" in DeleteRecord) {
      dispatch(setLoading(true));
      dispatch(deleteRegionById(DeleteRecord.id));
      dispatch(setSelectedUser(DeleteRecord));
    }
    dispatch(setOpenConfirmModal(false));
    // dispatch(setOpenDeleteModal(true));
    dispatch(setLoading(false));
  };
  useEffect(() => {
    setFilteredData(allRegionList);
  }, [allRegionList]);

  useEffect(() => {
    dispatch(setActiveMenus(3))
    fetchRegions();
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
      { path: location.pathname, label: "Region" },
    ];
    dispatch(setSingleListData(data));
  }, [location]);
  return (
    <>
      <div className="componentMainDiv">
        <ConfirmModal
          status="info"
          btnName="Yes"
          title="Are you sure you want to delete record?"
          onClickFun={deleteRecord}
        />
        <DeleteModal status="success" title="Record Deleted Successfully" />
        <AddEditRegionModal />
        <Breadcrumb breadcrumbs={trackingSingleData} />
        <PageHeader pageHeading="Region">
          <PermissionWrapper Scode="mset_03" rightsName="Add">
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
          columns={regionColumn}
          xScroll={900}
          filterField={true}
          searchField={true}
          chipsField={true}
          searchHandleFunc={(values) =>
            handleSearch(values, setFilteredData, allRegionList, dispatch)
          }
          getRowClassName={false}
          //   chipFiltersName={filterNames}
        />
      </div>
    </>
  );
};

export default Regions;

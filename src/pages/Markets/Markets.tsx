import React, { useEffect } from "react";
import TableWidget from "../../components/shared-components/TableWidget";
import PageHeader from "../../components/PageHeader";
import CustomButton from "../../components/shared-components/CustomButton";
import { PlusOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { setLoading } from "../../redux/slices/LoadingSlice";
import { useSelector } from "react-redux";
import { handleSearch } from "../../utils/FilterUtils";
import DateUtils from "../../utils/DateUtils";
import { notAvailable } from "../../utils/CommonUtils";
import { setSelectedUser, setUserAction } from "../../redux/slices/UserSlice";
import {
  setOpenConfirmModal,
  setOpenDeleteModal,
  setOpenUserAddEditModal,
} from "../../redux/slices/ModalSlice";
import MarketService from "../../services/MarketService";
import { setAllMarketList } from "../../redux/slices/MarketSlice";
import AddEditMarketModal from "./components/AddEditMarketModal";
import GetHelpService from "../../services/GetHelpService";
import { Flex } from "antd";
import { MdDeleteOutline } from "react-icons/md";
import { deleteMarketById } from "../../redux/actions/MarketActions";
import { FaRegEdit } from "react-icons/fa";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import { ColumnType } from "antd/es/table";
import { setfilterDrawerOpen } from "../../redux/slices/FilterDrawerSlice";
import FilterDrawer from "./components/OpenDrawer/OpenDrawer";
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

const Markets = () => {
  const dispatch = useAppDispatch();
  const loading = useSelector((state: any) => state.loading.loading);
  const [filteredData, setFilteredData] = React.useState<{}[]>([]);
  const [DeleteRecord, setDeleteRecord] = React.useState<MyData | {}>({});
  const allMarketList = useSelector((state: any) => state.market.allMarketList);
  const isDeleteLoading = useSelector(
    (state: any) => state.market.isDeleteLoading
  );
  const selectedUser = useSelector((state: any) => state.user.selectedUser);
  const [width, setWidth] = React.useState(window.innerWidth);

  const location = useLocation();

  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );
  const breadcrumbData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );

  const marketColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Id",
      className: "tableCol tab-column",
      // dataIndex: "id",
      render: (record) => <b className="pageText">{record.id}</b>,
      sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
      fixed: width > 800 ? "left" : undefined,
    },
    {
      title: "Name",
      className: "tableCol",
      render: (record) => <span>{record.title}</span>,
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: "Created",
      className: "tableCol",
      render: (record) => (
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
      render: (record) => (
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
      render: (record) => (
        <Flex gap="small" justify="end">
          <PermissionWrapper Scode="mset_02" rightsName="Edit">
            <CustomButton
              buttonTip="Edit"
              icon={<FaRegEdit size={21} />}
              outlineBtn={true}
              onClickFunc={() => onClickEdit(record)}
            />
          </PermissionWrapper>
          <PermissionWrapper Scode="mset_02" rightsName="Delete">
            <CustomButton
              icon={<MdDeleteOutline size={21} />}
              buttonTip="Delete"
              outlineBtn={true}
              onClickFunc={() => onClickDelete(record)}
              loading={record.id === selectedUser.id ? isDeleteLoading : false}
            />
          </PermissionWrapper>
        </Flex>
      ),
      fixed: width > 800 ? "right" : undefined,
    },
  ];

  const fetchMarkets = async () => {
    dispatch(setLoading(true));
    const data = await new GetHelpService().getHelpData("marketList", {});
    if (data?.status === 200) {
      const formattedData = data?.data?.value.map((item: any) => ({
        ...item,
        created: DateUtils.getDate(item?.created),
        modified: DateUtils.getDate(item?.modified),
      }));
      dispatch(setAllMarketList(formattedData));
      dispatch(setLoading(false));
    } else {
      dispatch(setLoading(false));
    }
  };

  const onClickAddNew = () => {
    dispatch(setUserAction("add"));
    dispatch(setOpenUserAddEditModal(true));
  };

  // const onClickDelete = (record: MyData) => {
  //   dispatch(deleteMarketById(record.id));
  //   dispatch(setSelectedUser(record));
  // };
  const onClickDelete = (record: MyData) => {
    dispatch(setOpenConfirmModal(true));
    setDeleteRecord(record);
  };
  const deleteRecord = () => {
    if ("id" in DeleteRecord) {
      dispatch(setLoading(true));
      dispatch(deleteMarketById(DeleteRecord.id));
      dispatch(setSelectedUser(DeleteRecord));
    }
    dispatch(setOpenConfirmModal(false));
    dispatch(setLoading(false));

    // dispatch(setOpenDeleteModal(true));
  };

  const onClickEdit = (record: MyData) => {
    dispatch(setUserAction("edit"));
    dispatch(setOpenUserAddEditModal(true));
    dispatch(setSelectedUser(record));
  };

  useEffect(() => {
    setFilteredData(allMarketList);
  }, [allMarketList]);

  useEffect(() => {
    dispatch(setActiveMenus(3))
    fetchMarkets();
    return () => {
      dispatch(setUserAction(null));
      dispatch(setOpenUserAddEditModal(false));
      dispatch(setSelectedUser({}));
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
    };
  }, []);
  useEffect(() => {
    const data = [
      { path: "/", label: "Dashboard" },
      { path: location.pathname, label: "Market" },
    ];
    dispatch(setSingleListData(data));
  }, [location]);
  const inputData = useSelector((state: any) => state.InputData.InputData);
  return (
    <div className="componentMainDiv">
      <ConfirmModal
        status="info"
        btnName="Yes"
        title="Are you sure you want to delete record?"
        onClickFun={deleteRecord}
      />
      <DeleteModal status="success" title="Record Deleted Successfully" />
      <AddEditMarketModal />
      <Breadcrumb breadcrumbs={trackingSingleData} />
      <PageHeader pageHeading="Market">
        <PermissionWrapper Scode="mset_02" rightsName="Add">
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
        columns={marketColumn}
        xScroll={900}
        searchField={true}
        chipsField={true}
        filterField={true}
        searchHandleFunc={(values) =>
          handleSearch(values, setFilteredData, allMarketList, dispatch)
        }
        //   chipFiltersName={filterNames}
        getRowClassName={false}
      />
    </div>
  );
};

export default Markets;

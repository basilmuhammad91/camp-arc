import React, { useEffect } from "react";
import TableWidget from "../../components/shared-components/TableWidget";
import { Flex, Tag } from "antd";
import { GoDotFill } from "react-icons/go";
import CustomButton from "../../components/shared-components/CustomButton";
import EditContractTypeModal from "./components/EditContractTypeModal";
import PageHeader from "../../components/PageHeader";
import { useSelector } from "react-redux";
import {
  setOpenAddContractModal,
  setOpenConfirmModal,
  setOpenDeleteModal,
  setOpenModal,
  setOpenSuccessModal,
} from "../../redux/slices/ModalSlice";
import AddContractTypeModal from "./components/AddContractTypeModal";
import ContractService from "../../services/ContractService";
import {
  setContractTypeData,
  setSelectedContractTypeData,
} from "../../redux/slices/ContractSlice";
import { setLoading } from "../../redux/slices/LoadingSlice";
import DateUtils from "../../utils/DateUtils";
import { statusColors, statusDotColors } from "../../utils/StatusUtils";
import { setFilterChipValue } from "../../redux/slices/FilterSlice";
import { PlusOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { handleSearch } from "../../utils/FilterUtils";
import GetHelpService from "../../services/GetHelpService";
import { FaRegEdit } from "react-icons/fa";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import { ColumnType } from "antd/es/table";
import FilterDrawer from "./components/OpenDrawer/OpenDrawer";
import { MdDeleteOutline } from "react-icons/md";
import { deleteContractById, getSingleContract } from "../../redux/actions/ContractActions";
import { setfilterDrawerOpen } from "../../redux/slices/FilterDrawerSlice";
import { setfilterChipsData } from "../../redux/slices/FilterChipsSlice";
import { setInputData } from "../../redux/slices/SearchFilterSlice";
import { useLocation } from "react-router-dom";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import { notAvailable } from "../../utils/CommonUtils";
import DeleteModal from "../../components/DeleteModal";
import ConfirmModal from "../../components/ConfirmModal";
import SuccessModal from "../../components/SuccessModal";
import PermissionWrapper from "../../auth/PermissionWrapper";
import { setActiveMenus } from "../../redux/slices/NavigationSlice";
// import { loadingReduxState } from "../../utils/ReduxStateUtils";

export interface MyData {
  id: number;
  title: string;
  isActive: boolean;
  created: string;
  createdBy: string;
  modified: string;
  modifiedBy: string;
}

const AddContractType = () => {
  const dispatch = useAppDispatch();
  const filterNames = ["All", "Active", "Inactive"];
  const [filteredData, setFilteredData] = React.useState<{}[]>([]);
  const [AllData, setAllData] = React.useState<{}[]>([]);
  const [DeleteRecord, setDeleteRecord] = React.useState<MyData | {}>({});
  const location = useLocation();
  const contractTypeData = useSelector(
    (state: any) => state.contract.contractTypeData
  );
console.log(contractTypeData,"contractTypeData")
  const filterChipValue = useSelector((state: any) => state.filter.filterChip);
  const loading = useSelector((state: any) => state.loading.loading);
 
  const onClickAddNew = () => {
    dispatch(setOpenAddContractModal(true));
  };
  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );
  const onClickDelete = (record: MyData) => {
    dispatch(setOpenConfirmModal(true));
    setDeleteRecord(record);
  };
  const deleteRecord = () => {
    if ("id" in DeleteRecord) {
      dispatch(setLoading(true));
      dispatch(deleteContractById(DeleteRecord.id));
    }
    dispatch(setOpenConfirmModal(false));
    dispatch(setLoading(false));
    // dispatch(setOpenDeleteModal(true));
  };

  const contractTypeColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title:"Id",
      className: "tableCol tab-column",
      render: (record) => <b className="pageText">{record.id}</b>,
      sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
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
          <span>{record.createdBy}</span>
          <br />
          <span>{DateUtils.getDate(record.created)}</span>
        </>
      ),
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
    {
      title: "Status",
      className: "tableCol",
      render: (record) => (
        <Tag color={statusColors(record.isActive)} className="statusTag">
          {/* <GoDotFill color={statusDotColors(record.isActive)} />{" "} */}
          {record.isActive ? "Active" : "Inactive"}
        </Tag>
      ),
      sorter: (a, b) =>
        a.isActive.toString().localeCompare(b.isActive.toString()),
    },
    {
      className: "tableCol",
      render: (record) => (
        <Flex gap="small" justify="end">
          <PermissionWrapper Scode="mset_01" rightsName="Edit">
            <CustomButton
              buttonTip="Edit"
              icon={<FaRegEdit size={21} />}
              outlineBtn={true}
              onClickFunc={() => onClickEdit(record)}
            />
          </PermissionWrapper>
          <PermissionWrapper Scode="mset_01" rightsName="Delete">
            <CustomButton
              icon={<MdDeleteOutline size={21} />}
              buttonTip="Delete"
              outlineBtn={true}
              onClickFunc={() => onClickDelete(record)}
              // loading={record.id === selectedUser.id ? isDeleteLoading : false}
            />
          </PermissionWrapper>
        </Flex>
      ),
    },
  ];

  const onClickEdit = (record: MyData) => {
    const id: number = record?.id || 0; 
    dispatch(getSingleContract(id.toString()));
    dispatch(setOpenModal(true));
    console.log(record,"record")
    dispatch(setSelectedContractTypeData(record));
    // dispatch(setSelectedContractTypeData(singleContractData));

  };
  const ChipsList = useSelector(
    (state: any) => state.FilterChips.filterChipsData
  );
  // const fetchContractList = async () => {
  //   dispatch(setLoading(true));
  //   const data = await new GetHelpService().getHelpData("contractTypeList", {});
  //   console.debug("data===", data);
  //   // if (data?.status === 200) {
  //   //   // dispatch(setContractTypeData(data?.data));
  //   //   if (filterChipValue !== "All") {
  //   //     const filterStatus = data?.data?.value?.filter(
  //   //       (obj: any) =>
  //   //         obj.isActive === (filterChipValue === "Active" ? true : false)
  //   //     );
  //   //     dispatch(setContractTypeData(filterStatus));
  //   //   } else {
  //   //     dispatch(setContractTypeData(data?.data?.value));
  //   //   }
  //   //   dispatch(setLoading(false));
  //   // }
  //   if(contractTypeData){
  //     if (filterChipValue !== "All") {

  //           const filterStatus = contractTypeData.filter(
  //             (obj: any) =>
  //             obj.isActive === (filterChipValue === "Active" ? true : false)
  //           );
  //           dispatch(setfilterChipsData(filterStatus))

  //           setFilteredData(filterStatus)
  //            console.log(filterStatus,"filterStatus")
  //         }

  //         else {

  //           setFilteredData(contractTypeData)
  //           dispatch(setfilterChipsData(data?.data?.value))
  //           dispatch(setContractTypeData(contractTypeData));
  //         }
  //         dispatch(setLoading(false));
  //   }
  //    else {
  //     dispatch(setLoading(false));
  //   }
  // };

  const fetchContractList = async () => {
    try {
      dispatch(setLoading(true));
      const data = await new GetHelpService().getHelpData(
        "contractTypeList",
        {}
      );

      if (data?.status === 200) {
        // const allData = data?.data?.value || [];
        const formattedData = data?.data?.value?.map((item: any) => ({
          ...item,
          created: DateUtils.getDate(item?.created),
          modified: DateUtils.getDate(item?.modified),
        }));
        dispatch(setContractTypeData(formattedData));
        setFilteredData(formattedData);
        setAllData(formattedData);
      }
      dispatch(setLoading(false));
    } catch (error) {
      console.error("Error fetching data:", error);
      dispatch(setLoading(false));
    }
  };

  React.useEffect(() => {
    const filterData = () => {
      if (filterChipValue !== "All") {
        const filterStatus = contractTypeData?.filter(
          (obj: any) =>
            obj.isActive === (filterChipValue === "Active" ? true : false)
        );
        console.log(filterStatus, "filterStatus");
        dispatch(setfilterChipsData(filterStatus));
        setFilteredData(filterStatus);
        dispatch(setInputData(""));

        console.log(filterStatus, "filterStatus");
      } else {
        setFilteredData(contractTypeData);
        // dispatch(setfilterChipsData(AllData));
        dispatch(setContractTypeData(contractTypeData));
      }
    };

    filterData();
  }, [filterChipValue, contractTypeData]);
  useEffect(() => {
    fetchContractList();
  }, []);

  useEffect(() => {
    setFilteredData(contractTypeData);
  }, [contractTypeData]);

  useEffect(() => {
    dispatch(setActiveMenus(3))
    return () => {
      dispatch(setFilterChipValue("All"));
      dispatch(setfilterDrawerOpen(false));
      dispatch(setOpenModal(false));
      dispatch(setfilterChipsData([]));
    };
  }, []);
  useEffect(() => {
    const data = [
      { path: "/", label: "Dashboard" },
      { path: location.pathname, label: "Contract Type" },
    ];
    dispatch(setSingleListData(data));
  }, [location]);
  return (
    <div className="componentMainDiv">
      <ConfirmModal
        status="info"
        btnName="Yes"
        title="Are you sure you want to delete record?"
        onClickFun={deleteRecord}
      />
      <DeleteModal status="success" title="Record Deleted Successfully" />
      <EditContractTypeModal func={fetchContractList} />
      <AddContractTypeModal func={fetchContractList} />
      <Breadcrumb breadcrumbs={trackingSingleData} />
      <PageHeader pageHeading="Contract Type">
        <PermissionWrapper Scode="mset_01" rightsName="Add">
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
        filterField={true}
        columns={contractTypeColumn}
        xScroll={900}
        searchField={true}
        chipsField={true}
        searchHandleFunc={(values) =>
          handleSearch(
            values,
            setFilteredData,
            ChipsList.length > 0 ? ChipsList : contractTypeData,
            dispatch,
            ["id", "title", "createdBy", "modifiedBy"]
          )
        }
        chipFiltersName={filterNames}
        getRowClassName={false}
      />
    </div>
  );
};

export default AddContractType;

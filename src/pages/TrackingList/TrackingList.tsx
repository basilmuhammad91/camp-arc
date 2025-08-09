import { useState, useEffect } from "react";
import "./TrackingList.css";
import { PlusOutlined } from "@ant-design/icons";
import TableWidget from "../../components/shared-components/TableWidget";
import { Flex, Progress, Tag, Space } from "antd";
import { AiOutlineFileText } from "react-icons/ai";
import { GoDotFill } from "react-icons/go";
import "../../components/shared-components/TableWidget/TableWidget.css";
import CustomButton from "../../components/shared-components/CustomButton";
import CreateContractModal from "./components/CreateContractModal/CreateContractModal";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { setOpenModal } from "../../redux/slices/ModalSlice";
import PageHeader from "../../components/PageHeader";
import { useAppDispatch } from "../../utils/ReduxUtils";
import {
  contractStatusColors,
  contractStatusDotColors,
  progressBarColor,
  progressBarStatus,
} from "../../utils/StatusUtils";
import { handleSearch } from "../../utils/FilterUtils";
import { setContractTrackingList } from "../../redux/slices/ContractSlice";
import { setFilterChipValue } from "../../redux/slices/FilterSlice";
import { setLoading } from "../../redux/slices/LoadingSlice";
import GetHelpService from "../../services/GetHelpService";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import { ColumnType } from "antd/es/table";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import { chipFilterArray, notAvailable } from "../../utils/CommonUtils";
import DateUtils from "../../utils/DateUtils";
import { setfilterDrawerOpen } from "../../redux/slices/FilterDrawerSlice";
import FilterDrawer from "./components/OpenDrawer/OpenDrawer";
import { setfilterChipsData } from "../../redux/slices/FilterChipsSlice";
import { setInputData } from "../../redux/slices/SearchFilterSlice";
import PermissionWrapper from "../../auth/PermissionWrapper";
import { setActiveMenus } from "../../redux/slices/NavigationSlice";
interface MyData2 {
  id: number;
  entityName: string;
  entityID: number;
  progress: number;
  vendorName: string;
  contractType: string;
  statusName: string;
  StatusID: number;
}

function TrackingList() {
  const [width, setWidth] = useState<number>(window.innerWidth);
  const dispatchAction = useAppDispatch();
  const [filteredData, setFilteredData] = useState<{}[]>([]);
  const [AllData, setAllData] = useState<{}[]>([]);
  const location = useLocation();
  const isLoading = useSelector((state: any) => state.loading.loading);
  const filterChipValue = useSelector((state: any) => state.filter.filterChip);

  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );

  const contractTrackingList = useSelector(
    (state: any) => state.contract.contractTrackingList
  );
  const ChipsList = useSelector(
    (state: any) => state.FilterChips.filterChipsData
  );

  const trackingColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Id",
      // dataIndex: "id",
      className: "tableCol tab-column",
     
      render: (record) =>( 
        
          
      <b className="pageText">{notAvailable(record.id)}</b>
 
      ),
      sorter: (a, b) => a.entityID.localeCompare(b.id),
    },
    {
      title: "Name",
      className: "tableCol",
      // fixed: width > 800 ? "left" : undefined,
      render: (record: any) => (

        <Link
          to={`/tracking_list/${record.id}`}
          className="referrenceLink"
          onClick={() => handleClick(record)}
        >
          <b>
            <Flex align="center" gap="middle">
              <AiOutlineFileText size={23}  />{" "}
              {record.entityName ? record.entityName : "Not Available"}
            </Flex>
          </b>
         </Link>
      ),
      sorter: (a, b) => a.entityName.localeCompare(b.entityName),
    },
   
    {
      title: "Entity Id",
      dataIndex: "entityID",
      className: "tableCol",
      sorter: (a, b) => a.entityID.localeCompare(b.entityID),
    },
    {
      title: "Progress",
      className: "tableCol",
      render: (record: MyData2) => (
        <>
          <Progress
            percent={progressBarStatus(record.StatusID) * 100}
            status="active"
            style={{ width: "5rem" }}
            strokeColor={progressBarColor(record.StatusID)}
          />
        </>
      ),
      sorter: (a, b) =>
        a.StatusID.toString().localeCompare(b.StatusID.toString()),
    },
    {
      title: "Vendor",
      dataIndex: "vendorName",
      className: "tableCol",
      sorter: (a, b) => a.vendorName.localeCompare(b.vendorName),
    },
    {
      title: "Contract Type",
      dataIndex: "contractType",
      className: "tableCol",
      sorter: (a, b) => a.contractType.localeCompare(b.contractType),
    },
    {
      title: "AMOUNT",
      // dataIndex: "contractAmount",
      className: "tableCol",
      render: (record: any) => (
        <div>
          {record.contractAmount?.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
          })}
        </div>
      ),
      sorter: (a, b) => a.contractAmount - b.contractAmount,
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
      title: "Status",
      className: "tableCol",
      fixed: width > 800 ? "right" : undefined,
      render: (record: MyData2) => (
        <div>
          <Tag
            color={contractStatusColors(record.StatusID)}
            className="statusTag"
          >
            {/* <GoDotFill color={contractStatusDotColors(record.StatusID)} />{" "} */}
            {record.statusName ? record.statusName : "Not Available"}
          </Tag>
        </div>
      ),
      sorter: (a, b) => a.statusName.localeCompare(b.statusName),
    },
  ];

  const handleClick = (record: any) => {
   
    const path = `/tracking_list/${record.id}`;
    const label = `Contract View -  ${record.id} `;
    const updatedListData = [
      ...trackingSingleData,
      { path: path, label: label },
    ];
    dispatchAction(setSingleListData(updatedListData));
  };

  const onClickOpenModal = () => {
    dispatchAction(setOpenModal(true));
  };

  useEffect(() => {
    dispatchAction(setActiveMenus(1))
    const handleResizeWindow = () => {
      return setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResizeWindow);
    return () => {
      window.removeEventListener("resize", handleResizeWindow);
      dispatchAction(setfilterChipsData([]));
    };
  }, []);

  useEffect(() => {
    setFilteredData(contractTrackingList);
  }, [contractTrackingList]);

  useEffect(() => {
    return () => {
      dispatchAction(setFilterChipValue("All"));
      dispatchAction(setfilterDrawerOpen(false));
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatchAction(setLoading(true));
        const data = await new GetHelpService().getHelpData("contractList", {});

        if (data?.status === 200) {
          // const allData = data?.data?.value || [];
          const formattedData = data?.data?.value.map((item: any) => ({
            ...item,
            created: DateUtils.getDate(item?.created),
            modified: DateUtils.getDate(item?.modified),
          }));
          dispatchAction(setContractTrackingList(formattedData));
          setFilteredData(formattedData);
          setAllData(formattedData);
        }
        dispatchAction(setLoading(false));
      } catch (error) {
        console.error("Error fetching data:", error);
        dispatchAction(setLoading(false));
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const filterData = () => {
      if (filterChipValue !== "All") {
        const filterStatus = contractTrackingList.filter(
          (obj: any) => obj.statusName === filterChipValue
        );
        dispatchAction(setfilterChipsData(filterStatus));
        setFilteredData(filterStatus);
        dispatchAction(setInputData(""));
      } else {
        setFilteredData(contractTrackingList);
        // dispatchAction(setfilterChipsData(AllData));
        dispatchAction(setContractTrackingList(contractTrackingList));
      }
    };

    filterData();
  }, [filterChipValue, contractTrackingList]);

  useEffect(() => {
    const data = [
      { path: "/", label: "Dashboard" },
      { path: location.pathname, label: "Tracking" },
    ];
    dispatchAction(setSingleListData(data));
  }, [location]);

  return (
    <div className="componentMainDiv">
      <Breadcrumb breadcrumbs={trackingSingleData} />
      <CreateContractModal />
      <PageHeader pageHeading="Tracking List">
        <PermissionWrapper Scode="mpor_02" rightsName="Add">
          <CustomButton
            icon={<PlusOutlined />}
            btnName={"New Contract"}
            onClickFunc={onClickOpenModal}
          />
        </PermissionWrapper>
      </PageHeader>
      <FilterDrawer />
      <TableWidget
        searchField={true}
        filterField={true}
        dataSource={filteredData}
        columns={trackingColumn}
        tableHeading={""}
        xScroll={1500}
        loading={isLoading}
        searchHandleFunc={(values) =>
          handleSearch(
            values,
            setFilteredData,
            ChipsList.length > 0 ? ChipsList : contractTrackingList,
            dispatchAction
          )
        }
        chipsField={true}
        chipFiltersName={chipFilterArray}
        getRowClassName={false}
      />
    </div>
  );
}

export default TrackingList;

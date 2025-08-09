import React, { useEffect } from "react";
import { Button, Flex, Progress, Space, Tabs, Tag } from "antd";
import TabPane from "antd/es/tabs/TabPane";
import "./VendorManagement.css";
import CustomButton from "../../components/shared-components/CustomButton";
import { BsChevronDown } from "react-icons/bs";
import TableWidget from "../../components/shared-components/TableWidget";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import { GoDotFill } from "react-icons/go";
import { PlusOutlined } from "@ant-design/icons";
import CreateVendorModal from "./components/CreateVendorModal/CreateVendorModal";
import { useSelector } from "react-redux";
import { setOpenModal } from "../../redux/slices/ModalSlice";
import PageHeader from "../../components/PageHeader";
import { Link } from "react-router-dom";
import { setVendorsData } from "../../redux/slices/VenodrSlice";
import {
  contractStatusColors,
  contractStatusDotColors,
  progressBarColor,
  progressBarStatus,
  statusColors,
  statusDotColors,
} from "../../utils/StatusUtils";
import SuccessModal from "../../components/SuccessModal";
import { setFilterChipValue } from "../../redux/slices/FilterSlice";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { setLoading } from "../../redux/slices/LoadingSlice";
import { handleSearch } from "../../utils/FilterUtils";
import GetHelpService from "../../services/GetHelpService";
import { notAvailable } from "../../utils/CommonUtils";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import { ColumnType } from "antd/es/table";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import { setfilterDrawerOpen } from "../../redux/slices/FilterDrawerSlice";
import FilterDrawer from "./components/OpenDrawer/OpenDrawer";
import { getExpireContract } from "../../redux/actions/VendorActions";
import { AiOutlineFileText } from "react-icons/ai";
import DateUtils from "../../utils/DateUtils";
import { setfilterChipsData } from "../../redux/slices/FilterChipsSlice";
import { setInputData } from "../../redux/slices/SearchFilterSlice";
import { useNavigate, useLocation } from "react-router-dom";
import PermissionWrapper from "../../auth/PermissionWrapper";
import { setActiveMenus } from "../../redux/slices/NavigationSlice";
function VendorManagement() {
  const [width, setWidth] = React.useState(window.innerWidth);
  // const [loading, setLoading] = React.useState(false);
  const dispatchAction = useAppDispatch();
  const [filteredData, setFilteredData] = React.useState<{}[]>([]);
  const [filteredData2, setFilteredData2] = React.useState<{}[]>([]);
  const [AllData, setAllData] = React.useState<{}[]>([]);
  const vendorsData = useSelector((state: any) => state.vendor.vendorsData);
  const isLoading = useSelector((state: any) => state.loading.loading);
  const filterChipValue = useSelector((state: any) => state.filter.filterChip);
  console.log(filterChipValue,"filterChipValue")
  const filterNames = ["All", "Active", "Inactive"];
  const ExpiringData = useSelector((state: any) => state.vendor.ExpiringData);
  const inputData = useSelector((state: any) => state.InputData.InputData);
  console.log("ExpiringData==", inputData);

  const ChipsList = useSelector(
    (state: any) => state.FilterChips.filterChipsData
  );
  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );

  console.log("ExpiringData==", inputData);
  const navigate = useNavigate();
  const location = useLocation();

  const onClickOpenModal = () => {
    dispatchAction(setOpenModal(true));
  };

  const fetchVendors = async () => {
    try {
      dispatchAction(setLoading(true));
      const data = await new GetHelpService().getHelpData("vendorList", {});

      if (data?.status === 200) {
        // const allData = data?.data?.value || [];
        const formattedData = data?.data?.value.map((item: any) => ({
          ...item,
          created: DateUtils.getDate(item?.created),
          modified: DateUtils.getDate(item?.modified),
        }));
        dispatchAction(setVendorsData(formattedData));
        setFilteredData(formattedData);
        setAllData(formattedData);
      }
      dispatchAction(setLoading(false));
    } catch (error) {
      console.error("Error fetching data:", error);
      dispatchAction(setLoading(false));
    }
  };

  const vendorColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Id",
      // dataIndex: "id",
      className: "tableCol tab-column",
      render: (record) => (
    <>
      <b className="pageText">{notAvailable(record.id)}</b>
     </>
      ),
      sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
    },
    {
      title: "Name",
      className: "tableCol",
      // fixed: width > 800 ? "left" : undefined,
      render: (record) => (
        <Link
          to={`/vendor_management/${record.id}`}
          className="referrenceLink"
          onClick={() => handleClick(record)}
        >
          <div >
            <Flex align="center" gap="middle" >
              <HiOutlineOfficeBuilding size={23}  /> {record.name}
            </Flex>
          </div>
         </Link>
      ),
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    // {
    //   title: "Id",
    //   className: "tableCol",
    //   render: (record) => (
    //     <div className="two-line-clamp">{notAvailable(record.id)}</div>
    //   ),
    //   sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
    // },
    {
      title: "Street Address",
      className: "tableCol",
      render: (record) => (
        <div className="two-line-clamp">
          {notAvailable(record.streetAddress)}
        </div>
      ),
      sorter: (a, b) => a.streetAddress.localeCompare(b.streetAddress),
    },
    {
      title: "City",
      dataIndex: "city",
      className: "tableCol",
      sorter: (a, b) => a.city.localeCompare(b.city),
    },
    {
      title: "State",
      dataIndex: "state",
      className: "tableCol",
      sorter: (a, b) => a.state.localeCompare(b.state),
    },
    {
      title: "Zip Code",
      dataIndex: "zipCode",
      className: "tableCol",
      sorter: (a, b) => a.zipCode.localeCompare(b.zipCode),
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
      // dataIndex: 'status',
      className: "tableCol fixing",
      fixed: width > 800 ? "right" : undefined,
      render: (record) => (
        <div>
          <Tag color={statusColors(record.isActive)} className="statusTag">
            {/* <GoDotFill color={statusDotColors(record.isActive)} />{" "} */}
            {record.isActive ? "Active" : "Inactive"}
          </Tag>
        </div>
      ),
      sorter: (a, b) =>
        a.isActive.toString().localeCompare(b.isActive.toString()),
    },
  ];

  const vendorExpiringColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Name",
      className: "tableCol",
      fixed: width > 800 ? "left" : undefined,
      render: (record) => (
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            className={record?.expiryIndicator === "Past" ? "row-expired" : ""}
          ></div>
          <b style={{ color: "#808080" }}>
            <Flex align="center" gap="middle">
              <AiOutlineFileText size={23} />{" "}
              <>{notAvailable(record.entityName)}</>
            </Flex>
          </b>
        </div>
      ),
      sorter: (a, b) => a.entityName.localeCompare(b.entityName),
    },
    {
      title: "Entity Id",
      className: "tableCol",
      render: (record) => <>{notAvailable(record.entityID)}</>,
      sorter: (a, b) => a.entityID.localeCompare(b.entityID),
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
      title: "Amount",
      className: "tableCol",
      render: (record: any) => (
        <div>
          {record.contractAmount?.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
          })}
        </div>
      ),
      sorter: (a, b) =>
        a.contractAmount.toString().localeCompare(b.contractAmount.toString()),
    },
    {
      title: "Expiring Date",
      className: "tableCol",
      render: (record: any) => (
        <div>{notAvailable(DateUtils.getDate(record.expiringDate))}</div>
      ),
      sorter: (a, b) => a.expiringDate.localeCompare(b.expiringDate),
    },
    {
      title: "Expiring Indicator",
      className: "tableCol",
      render: (record: any) => (
        <div>{notAvailable(record?.expiryIndicator)}</div>
      ),
      sorter: (a, b) => a.expiryIndicator.localeCompare(b.expiryIndicator),
    },
    {
      title: "Status",
      className: "tableCol",
      fixed: width > 800 ? "right" : undefined,
      render: (record) => (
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
    const path = `/vendor_management/${record.id}`;
    const label = `${record.name} `;
    const updatedListData = [
      ...trackingSingleData,
      { path: path, label: label },
    ];
    dispatchAction(setSingleListData(updatedListData));
  };

  useEffect(() => {
    const filterData = () => {
      if (filterChipValue !== "All") {
        const filterStatus = vendorsData?.filter(
          (obj: any) =>
            obj.isActive === (filterChipValue === "Active" ? true : false)
        );
        console.log(filterStatus,"filterStatus")
        dispatchAction(setfilterChipsData(filterStatus));
        setFilteredData(filterStatus);
        dispatchAction(setInputData(""));
      } else {
        setFilteredData(vendorsData);
        // dispatchAction(setfilterChipsData(AllData));
        dispatchAction(setVendorsData(vendorsData));
      }
    };

    filterData();
  }, [filterChipValue, vendorsData]);

  useEffect(() => {
    setFilteredData(vendorsData);
    setFilteredData2(ExpiringData);
  }, [vendorsData, ExpiringData]);

  useEffect(() => {
    dispatchAction(getExpireContract());
    fetchVendors();
    return () => {
      dispatchAction(setFilterChipValue("All"));
      dispatchAction(setfilterDrawerOpen(false));
    };
  }, []);

  useEffect(() => {
    dispatchAction(setActiveMenus(2))
    const handleResizeWindow = () => {
      // console.log("inner width===", window.innerWidth);
      return setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResizeWindow);
    return () => {
      window.removeEventListener("resize", handleResizeWindow);
      dispatchAction(setfilterChipsData([]));
    };
  }, []);

  // useEffect(() => {
  //   fetchVendors();
  // }, []);

  useEffect(() => {
    setFilteredData(vendorsData);
    setFilteredData2(ExpiringData);
  }, [vendorsData, ExpiringData]);

  console.log(vendorsData, "vendor");
  

  useEffect(() => {
    const data = [
      { path: "/", label: "Dashboard" },
      { path: location.pathname, label: "Vendor Management" },
    ];
    dispatchAction(setSingleListData(data));
  }, [location]);



  return (
    <div className="componentMainDiv vendorMainDiv">
      <CreateVendorModal />
      <SuccessModal
        onClickFun={fetchVendors}
        status="success"
        title="Successfully Vendor Created!"
        subTitle="Thank you for choosing BioMed CAMP. "
      />
      <Breadcrumb breadcrumbs={trackingSingleData} />
      <PageHeader pageHeading="Vendor Management">
        <PermissionWrapper Scode="mven_01" rightsName="Add">
          <Space>
            <CustomButton
              icon={<PlusOutlined />}
              btnName={"Create New"}
              onClickFunc={onClickOpenModal}
            />
            {/* <CustomButton
            afterIcon={<BsChevronDown />}
            btnName={"Active"}
            onClickFunc={onClickOpenModal}
          /> */}
          </Space>
        </PermissionWrapper>
      </PageHeader>
      <FilterDrawer />
      <Tabs
        defaultActiveKey="1"
        centered
        size="large"
        style={{ marginTop: "" }}
      >
        <TabPane tab="Vendor" key="1">
          <TableWidget
            searchField={true}
            chipsField={true}
            dataSource={filteredData}
            columns={vendorColumn}
            xScroll={1300}
            tableHeading={"Vendor"}
            loading={isLoading}
            searchHandleFunc={(values) =>
              handleSearch(
                values,
                setFilteredData,
                ChipsList.length > 0 ? ChipsList : vendorsData,
                dispatchAction
              )
            }
            chipFiltersName={filterNames}
            filterField={true}
            getRowClassName={false}
          />
        </TabPane>
        <TabPane tab="Contract Expiring" key="2">
          <TableWidget
            searchField={true}
            filterField={false}
            dataSource={filteredData2}
            columns={vendorExpiringColumn}
            xScroll={1300}
            searchHandleFunc={(values) =>
              handleSearch(
                values,
                setFilteredData2,
                ExpiringData,
                dispatchAction
              )
            }
            tableHeading={"Contract Expiring"}
            getRowClassName={false}
          />
        </TabPane>
      </Tabs>
    </div>
  );
}

export default VendorManagement;

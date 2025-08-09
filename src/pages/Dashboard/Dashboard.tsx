import React, { useEffect } from "react";
import { Card, Col, Flex, Progress, Result, Row, Space, Spin } from "antd";
import {
  FaFileSignature,
  FaFileContract,
  FaFileLines,
  FaFilePen,
} from "react-icons/fa6";
import "./Dashboard.css";
import ReactApexChart from "react-apexcharts";
import TableWidget from "../../components/shared-components/TableWidget";
import PageHeader from "../../components/PageHeader";
import CustomButton from "../../components/shared-components/CustomButton";
import FloatButtonWidget from "../../components/shared-components/FloatButtonWidget";
import { MdAddCircle } from "react-icons/md";
import { useSelector } from "react-redux";
import { setOpenModal } from "../../redux/slices/ModalSlice";
import CreateContractModal from "../TrackingList/components/CreateContractModal/CreateContractModal";
import { PlusOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { useMsal } from "@azure/msal-react";
import { getRbacUserById } from "../../redux/actions/UserActions";
import { getRandomColor, notAvailable } from "../../utils/CommonUtils";
import {
  getContractTypeGraphCount,
  getDashboardCount,
  getDashboardTracking,
  getDashboardVendors,
  getMarketGraphCount,
  getRegionGraphCount,
} from "../../redux/actions/DashboardAction";
import { ColumnType } from "antd/es/table";
import { AiOutlineFileText } from "react-icons/ai";
import { Link, useLocation } from "react-router-dom";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import {
  contractStatusColors,
  contractStatusDotColors,
  progressBarColor,
  progressBarStatus,
} from "../../utils/StatusUtils";
import { GoDotFill } from "react-icons/go";
// import { useAppDispatch } from "../../utils/ReduxUtils";
import { Tag } from "antd";
// import { setDashboardContract } from "../../redux/slices/DashboardContractSlice";
// import { setdashboardRegionContract } from "../../redux/slices/DashboardRegionSlice";
// import { setdashboardMarketContract } from "../../redux/slices/DashboardMarketSlice";
import DateUtils from "../../utils/DateUtils";
import { CheckPermission } from "../../auth/CheckPermission";
import { CheckRightsPermission } from "../../utils/PermissionUtils";
import PermissionWrapper from "../../auth/PermissionWrapper";
import { setActiveMenus } from "../../redux/slices/NavigationSlice";
import { purgeData } from "../../redux/store";
import { azureLoginUrl } from "../../authConfig";
// import { checkPermission } from "../../auth/CheckPermission";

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

function Dashboard() {
  const location = useLocation();
  const path = location.pathname;
  const [width, setWidth] = React.useState(window.innerWidth);
  const dispatch = useAppDispatch();
  const dashboardVendors = useSelector(
    (state: any) => state.dashboard.dashboardVendors
  );
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  console.log(rbacUserData,"rbacUserData")
  const dashboardLoading = useSelector(
    (state: any) => state.dashboard.isLoading
  );
  const dashboardContractCount = useSelector(
    (state: any) => state.dashboard.dashboardCount
  );
  const dashboardContractGraph = useSelector(
    (state: any) => state.dashboard.contractGraph
  );
  const dashboardMarketGraph = useSelector(
    (state: any) => state.dashboard.marketGraph
  );
  const dashboardRegionGraph = useSelector(
    (state: any) => state.dashboard.regionGraph
  );
  const isLoading = useSelector((state: any) => state.contract.isLoading);
  const decodedToken = useSelector((state: any) => state.user.decodedToken);
  const dashboardTrackingList = useSelector(
    (state: any) => state.dashboard.dashboardTrackingList
  );
  const permissionData = useSelector((state: any) => state.user.permissionData);
console.log(permissionData,"permissionData")
  const stateOne = {
    series: dashboardRegionGraph
      ? dashboardRegionGraph?.map((item: any) => item?.ContractCount)
      : [],
    options: {
      labels: dashboardRegionGraph
        ? dashboardRegionGraph?.map((item: any) => item?.RegionName)
        : [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      fill: {
        colors: ["#DC4405", "#0088F0", "#F9B236"],
      },
      legend: {
        position: "bottom" as "bottom",
        fontFamily: "Montserrat",
        fontWeight: 500,
        markers: {
          fillColors: ["#DC4405", "#0088F0", "#F9B236"],
        },
      },
      colors: ["#DC4405", "#0088F0", "#F9B236"],
    },
  };

  const state = {
    series: dashboardContractGraph
      ? dashboardContractGraph?.map((item: any) => item?.ContractCount)
      : [],
    options: {
      labels: dashboardContractGraph
        ? dashboardContractGraph?.map((item: any) => item?.ContractType)
        : [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      fill: {
        colors: ["#DC4405", "#0088F0", "#F9B236"],
      },
      legend: {
        position: "bottom" as "bottom",
        fontFamily: "Montserrat",
        fontWeight: 500,
        markers: {
          fillColors: ["#DC4405", "#0088F0", "#F9B236"],
        },
      },
      colors: ["#DC4405", "#0088F0", "#F9B236"],
    },
  };

  const contractTypeState = {
    series: [
      {
        data: dashboardContractGraph
          ? dashboardContractGraph?.map((item: any) => item?.ContractCount)
          : [],
      },
    ],
    options: {
      labels: dashboardContractGraph
        ? dashboardContractGraph?.map((item: any) => item?.ContractType)
        : [],
      chart: {
        // type: "bar",
        // height: 350,
      },
      responsive: [
        {
          breakpoint: 992,
          options: {
            chart: {
              width: 800,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      plotOptions: {
        bar: {
          borderRadius: 4,
          horizontal: true,
        },
      },
      dataLabels: {
        enabled: true,
      },
      xaxis: {
        categories: dashboardContractGraph
          ? dashboardContractGraph?.map((item: any) => item?.ContractType)
          : [],
      },
    },
  };

  const stateTwo = {
    series: dashboardMarketGraph
      ? dashboardMarketGraph?.map((item: any) => item?.ContractCount)
      : [],
    options: {
      labels: dashboardMarketGraph
        ? dashboardMarketGraph?.map((item: any) => item?.marketName)
        : [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      fill: {
        colors: ["#DC4405", "#0088F0", "#F9B236"],
      },
      legend: {
        position: "bottom" as "bottom",
        fontFamily: "Montserrat",
        fontWeight: 500,
        markers: {
          fillColors: ["#DC4405", "#0088F0", "#F9B236"],
        },
      },
      colors: ["#DC4405", "#0088F0", "#F9B236"],
    },
  };

  const cardItems = [
    {
      id: 1,
      icon: <FaFilePen size={23} />,
      heading: "Contracts Requested",
      color: "#D3703D",
      count:
        dashboardContractCount && dashboardContractCount[0]?.Last30Days_Request,
      percent:
        dashboardContractCount && dashboardContractCount[0]?.Last30Days_Request,
      trailColor: "#FFEDE3",
      total: dashboardContractCount && dashboardContractCount[0]?.TRequest,
    },
    {
      id: 2,
      icon: <FaFileLines size={23} />,
      heading: "Contracts Prepared",
      color: "HSL(282, 54%, 67%)",
      count:
        dashboardContractCount &&
        dashboardContractCount[0]?.Last30Days_Preparation,
      percent:
        dashboardContractCount &&
        dashboardContractCount[0]?.Last30Days_Preparation,
      trailColor: "rgb(232 213 242)",
      total: dashboardContractCount && dashboardContractCount[0]?.TPreparation,
    },
    {
      id: 3,
      icon: <FaFileSignature size={23} />,
      heading: "Contracts Reviewed",
      color: "#3BACB7",
      count:
        dashboardContractCount &&
        dashboardContractCount[0]?.Last30Days_Reviewed,
      percent:
        dashboardContractCount &&
        dashboardContractCount[0]?.Last30Days_Reviewed,
      trailColor: "#E4FFF9",
      total: dashboardContractCount && dashboardContractCount[0]?.TReviewed,
    },
    {
      id: 4,
      icon: <FaFileContract size={23} />,
      heading: "Contracts Executed",
      color: "#34C354",
      count:
        dashboardContractCount &&
        dashboardContractCount[0]?.Last30Days_Executed,
      percent:
        dashboardContractCount &&
        dashboardContractCount[0]?.Last30Days_Executed,
      trailColor: "#E4FFEA",
      total: dashboardContractCount && dashboardContractCount[0]?.TExecuted,
    },
  ];

  const onHandleFloatBtn = () => {
    dispatch(setOpenModal(true));
  };

  const trackingColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Id",
      // dataIndex: "id",
      className: "tableCol fixedColLeft tab-column",
      fixed: width > 800 ? "left" : undefined,
      render: (record) => (
       
      <b className="pageText">{notAvailable(record.id)}</b>
   
      ),
      sorter: (a, b) =>a.id.toString().localeCompare(b.id.toString()),
    },
    {
      title: "Name",
      className: "tableCol",
      
      // colSpan:3,
      // rowSpan:3,
      render: (record: any) => (
        <Link
          to={`/tracking_list/${record.id}`}
          state={{ path }}
          className="referrenceLink"
          // onClick={() => handleClick(record)}
        >
          <b>
            <Flex align="center" gap="small">
              <div style={{ height: "2rem", width: "2rem" }}>
                <AiOutlineFileText size={23} />
              </div>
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
            percent={progressBarStatus(record?.StatusID) * 100}
            status="active"
            style={{ width: "5rem" }}
            strokeColor={progressBarColor(record?.StatusID)}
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
      title: "Amount",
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
      className: "tableCol fixing",
      fixed: width > 800 ? "right" : undefined,
      // align:'center',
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

  // const handleClick = (record: any) => {
  //   const path = `/tracking_list/${record.id}`;
  //   const label = `Contract View -  ${record.id} `;

  //   const updatedListData = [
  //     { path: "/", label: "Dashboard" },
  //     { path: path, label: label },
  //   ];
  //   dispatch(setSingleListData(updatedListData));
  // };

  // const handle = (record: any) => {
  //   const path = `/vendor_management/${record.vendorID}`;
  //   const label = `${record.name} `;
  //   const updatedListData = [
  //     { path: "/", label: "Dashboard" },
  //     { path: path, label: label },
  //   ];
  //   dispatch(setSingleListData(updatedListData));
  // };
  const  groupNameAtIndex0 = permissionData[0]?.GroupName;
  useEffect(() => {
    const handleResizeWindow = () => {
      // console.log("inner width===", window.innerWidth);
      return setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResizeWindow);
    return () => {
      window.removeEventListener("resize", handleResizeWindow);
    };
  }, []);

  useEffect(() => {
    // debugger
    const rbacUser = {
      name: "findUserByAzID",
      filters: {
        azobjectid: decodedToken?.sub,
      },
    };
    dispatch(getRbacUserById(rbacUser));
    dispatch(
      getDashboardCount({ name: "dashboardContractCount", filters: {} })
    );
    dispatch(getDashboardTracking({ name: "dashboardTracking", filters: {} }));
    dispatch(getDashboardVendors({ name: "dashboardVendors", filters: {} }));
    dispatch(
      getContractTypeGraphCount({
        name: "dashboardContractByContractType",
        filters: {},
      })
    );
    dispatch(
      getMarketGraphCount({ name: "dashboardContractByMarket", filters: {} })
    );
    dispatch(
      getRegionGraphCount({ name: "dashboardContractByRegion", filters: {} })
    );
  }, []);

  useEffect(() => {
    dispatch(setActiveMenus(1))
    const handleResizeWindow = () => {
      return setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResizeWindow);
    return () => {
      window.removeEventListener("resize", handleResizeWindow);
    };
  }, []);


  return (
    <Spin spinning={dashboardLoading}>
      <div className="componentMainDiv">
        <CreateContractModal />
        <PermissionWrapper Scode="mpor_01" rightsName="Add">
          <FloatButtonWidget
            tooltip="Create New Contract"
            onClickFunc={onHandleFloatBtn}
            icon={<MdAddCircle size={40} style={{ color: "white" }} />}
          />
        </PermissionWrapper>
        <PageHeader
          pageHeading={`Welcome, ${notAvailable(rbacUserData?.FullName)} - ${groupNameAtIndex0}`}>
           {/* #00549F */}
          <PermissionWrapper Scode="mpor_01" rightsName="Add">
            <Flex wrap="wrap" justify="center" gap="small">
              <CustomButton
                afterIcon={<PlusOutlined />}
                btnName={"New Contract"}
                onClickFunc={onHandleFloatBtn}
              />
              {/* <CustomButton
            afterIcon={<BsChevronDown />}
            btnName={"Last 6 Months"}
          />
          <CustomButton afterIcon={<BsChevronDown />} btnName={"All"}/> */}
            </Flex>
          </PermissionWrapper>
        </PageHeader>

        {/* ----Widget Row 1----- */}
        <Row gutter={[16, 16]} style={{ marginTop: "2rem" }}>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <Row gutter={[16, 16]}>
              {cardItems?.map((data) => (
                <Col
                  xs={24}
                  sm={24}
                  md={12}
                  lg={12}
                  xl={12}
                  xxl={12}
                  key={data.id}
                >
                  <Card>
                    <div
                      className="dashboardWidgetIcon alignCenter"
                      style={{
                        color: data.color,
                        backgroundColor: data.trailColor,
                      }}
                    >
                      {data.icon}
                    </div>
                    <div
                      className="dashboardWidgetHeading"
                      style={{ marginTop: "1rem" }}
                    >
                      {data.heading}
                    </div>
                    <div>
                      <Progress
                        percent={data.percent}
                        status="active"
                        strokeColor={data.color}
                        showInfo={false}
                        trailColor={data.trailColor}
                        strokeWidth={3}
                      />
                    </div>
                    <div className="centerSpaceBetween">
                      <span>
                        <b>Total: {data.total}</b>
                      </span>
                      <span>Last 30 Days ({data.count})</span>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <Card style={{ height: "24.5rem" }}>
              <div className="dashboardWidgetHeading">
                Contracts Analytics <br />{" "}
                <i
                  style={{ color: "silver", fontSize: "var(--normalFontSize)" }}
                >
                  (By Contract Type)
                </i>
              </div>
              <div
                className="contractTypeChartDiv"
                style={{ marginTop: "0.5rem" }}
              >
                {dashboardContractGraph?.legnth === 0 ? (
                  <div className="emptyWidgetDiv">
                    <Result
                      status="info"
                      title="Contract Type Not Added Yet."
                    />
                  </div>
                ) : (
                  dashboardContractGraph?.map((data: any) => (
                    <div key={data.vendorID} style={{ marginTop: "0.5rem" }}>
                      <div className="centerSpaceBetween">
                        <span>{data.ContractType}</span>

                        <span>({data.ContractCount})</span>
                      </div>
                      <div>
                        <Progress
                          percent={data.ContractCount}
                          status="active"
                          strokeWidth={3}
                          strokeColor={"#3BACB7"}
                          // trailColor={"#3BACB7"}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
            {/* <Card
              className="chart-height"
              style={{ height: "24.5rem" }}
            >
              <div className="dashboardWidgetHeading">
                Contracts Analytics <br />{" "}
                <i
                  style={{ color: "silver", fontSize: "var(--normalFontSize)" }}
                >
                  (By Contract Type)
                </i>
              </div>
              <div style={{height:"20rem", backgroundColor:"pink", padding:"10px 0", overflowY:"scroll"}}>
                <div className="dashboardChartDiv">
                  <ReactApexChart
                    options={contractTypeState?.options}
                    series={contractTypeState?.series}
                    type="bar"
                    width={600}
                  />
                </div>
              </div>
            </Card> */}
          </Col>
        </Row>

        {/* ----Widget Row 2------ */}
        <Row gutter={[16, 16]} style={{ marginTop: "2rem" }}>
          <Col xs={24} sm={24} md={24} lg={12} xl={8} xxl={8}>
            <Card className="chart-height">
              <div className="dashboardWidgetHeading">
                Contracts Analytics <br />{" "}
                <i
                  style={{ color: "silver", fontSize: "var(--normalFontSize)" }}
                >
                  (By Region)
                </i>
              </div>
              <div className="dashboardChartDiv">
                {dashboardRegionGraph?.length === 0 ? (
                  <div className="emptyWidgetDiv">
                    <Result status="info" title="Region Not Added Yet." />
                  </div>
                ) : (
                  <ReactApexChart
                    options={stateOne?.options}
                    series={stateOne?.series}
                    type="donut"
                    width={400}
                  />
                )}
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={8} xxl={8}>
            {/* <Card className="chart-height">
              <div className="dashboardWidgetHeading">
                Contracts Analytics <br />{" "}
                <i
                  style={{ color: "silver", fontSize: "var(--normalFontSize)" }}
                >
                  (By Contract Type)
                </i>
              </div>
              <div className="dashboardChartDiv">
                <ReactApexChart
                  options={contractTypeState?.options}
                  series={contractTypeState?.series}
                  type="bar"
                  width={500}
                />
              </div>
            </Card> */}
            <Card className="chart-height">
              <div className="dashboardWidgetHeading">
                Contracts Analytics <br />
                <i
                  style={{ color: "silver", fontSize: "var(--normalFontSize)" }}
                >
                  (By Market)
                </i>
              </div>
              <div className="dashboardChartDiv">
                {dashboardMarketGraph?.length === 0 ? (
                  <div className="emptyWidgetDiv">
                    <Result status="info" title="Market Not Added Yet." />
                  </div>
                ) : (
                  <ReactApexChart
                    options={stateTwo?.options}
                    series={stateTwo?.series}
                    type="donut"
                    width={400}
                  />
                )}
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={24} md={24} lg={24} xl={8} xxl={8}>
            <Card style={{ height: "25.5rem" }}>
              <div className="dashboardWidgetHeading">Top 5 Vendors</div>
              <div style={{ marginTop: "0.5rem" }}>
                {dashboardVendors?.map((data: any) => (
                  <div key={data.vendorID} style={{ marginTop: "0.5rem" }}>
                    <div className="centerSpaceBetween">
                      <span>
                        <Link
                          to={`/vendor_management/${data?.vendorID}`}
                          style={{ color: "#13294B", cursor: "pointer" }}
                          // onClick={() => handle(data)}
                        >
                          {data.name}
                        </Link>
                      </span>

                      <span>({data.contractCount})</span>
                    </div>
                    <div>
                      <Progress
                        percent={data.contractCount}
                        status="active"
                        strokeWidth={3}
                        strokeColor={"#00549F"}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Col>
        </Row>

        <TableWidget
          searchField={false}
          filterField={false}
          dataSource={dashboardTrackingList}
          columns={trackingColumn}
          xScroll={1500}
          tableHeading={"Tracking List - (Top 10 Records)"}
          loading={isLoading}
          pagination={false}
          getRowClassName={false}
        />
      </div>
    </Spin>
  );
}

export default Dashboard;

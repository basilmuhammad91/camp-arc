import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  Col,
  Divider,
  Dropdown,
  Flex,
  Menu,
  MenuProps,
  Popconfirm,
  Row,
  Space,
  Spin,
  Tabs,
  TabsProps,
  Tag,
  Tooltip,
  message,
} from "antd";
import { TfiMarkerAlt } from "react-icons/tfi";
import "./ContractView.css";
import CustomButton from "../../components/shared-components/CustomButton";
import contractImagePrepared from "../../assets/images/contractImagePrepared.svg";
import contractImageReviewed from "../../assets/images/contractImageReviewed.svg";
import contractImageExecuted from "../../assets/images/contractImageExecuted.svg";
import TableWidget from "../../components/shared-components/TableWidget";
import { BsThreeDots } from "react-icons/bs";
import InfoTab from "./components/ContractTabs/InfoTab";
import ActivityTab from "./components/ContractTabs/ActivityTab";
import ChatTab from "./components/ContractTabs/ChatTab";
import { InboxOutlined } from "@ant-design/icons";
import { RiDeleteBin2Line } from "react-icons/ri";

import pdfImagePlaceholder from "../../assets/images/pdfImage.png";
import docImagePlaceholder from "../../assets/images/docImage.png";
import excel from '../../assets/images/excel.png'
import { useLocation, useParams } from "react-router-dom";

import { MdOutlineAdd } from "react-icons/md";
import PageHeader from "../../components/PageHeader";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { getSingleContractRecord } from "../../redux/actions/ContractActions";
import { useSelector } from "react-redux";
import DateUtils from "../../utils/DateUtils";
import DocumentService from "../../services/DocumentService";
import FloatButtonWidget from "../../components/shared-components/FloatButtonWidget";
import ContractService from "../../services/ContractService";
import { setLoading } from "../../redux/slices/LoadingSlice";
import {
  setOpenConfirmModal,
  setOpenSuccessModal,
} from "../../redux/slices/ModalSlice";
import { useNavigate } from "react-router-dom";
import SuccessModal from "../../components/SuccessModal";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import {
  contractStatusColors,
  contractStatusEnum,
} from "../../utils/StatusUtils";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaArrowAltCircleDown } from "react-icons/fa";
import Item from "antd/es/list/Item";
import { ColumnType } from "antd/es/table";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import ConfirmModal from "../../components/ConfirmModal";
import { getFirstLetters } from "../../utils/NameUtils";
import building from "../../assets/images/building.png";
import { FaDownload } from "react-icons/fa6";
import PermissionWrapper from "../../auth/PermissionWrapper";
import ContractTypeFields from "./components/contractTypeFields/ContractTypeFields";
interface MyData {
  id: number;
  name: string;
  created_by: string;
  status: string;
  updated_on: string;
  status_id: any;
}
interface MyDataa {
  LastModified: string;
  ModifiedBy: string;
  Name: string;
  DisplayName: string;
  ContainerName: string;
}
interface MyColumn {
  title: string;
  dataIndex?: keyof MyData;
  className?: string;
  // Add 'fixed' and 'align' properties if needed
  render?: (record: MyData) => React.ReactNode;
}

const ContractView = () => {
  const navigate = useNavigate();
  // const location=useLocation();
  // console.log(location)
  const params = useParams();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const [imageUrl, setImageUrl] = useState<string | undefined>();
  const [selectedFile, setSelectedFile] = useState<File | undefined>();
  const [DownloadFile, setDownloadFile] = useState([]);
  const [newData, setNewData] = useState<{ [key: string]: any }>([]);
  // const [latestFile, setLatestFile] = useState<{[key: string]: any}>({});
  let data = [];
  let latestContract;
  const singleContractRecord = useSelector(
    (state: any) => state.contract.singleContractRecord
  );
  console.log(singleContractRecord, "singleContractRecord");
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const loading = useSelector((state: any) => state.loading.loading);
  const doumentLoading = useSelector((state: any) => state.contract.isLoading);
  const statusFinalObject = useSelector(
    (state: any) => state.contract.statusFinalObject
  );
  const contractDocuments = useSelector(
    (state: any) => state.contract.contractDocuments
  );
  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );

  const isPreparerIdExists =
    singleContractRecord?.entityMaster?.contractApprovers?.some((item: any) => {
      const preparerIDs = item.Preparer.split(",").map(Number);
      return preparerIDs.includes(rbacUserData?.ID);
    });

  const isReviewerIdExists =
    singleContractRecord?.entityMaster?.contractApprovers?.some((item: any) => {
      const reviewerIDs = item.Reviewer.split(",").map(Number);
      return reviewerIDs.includes(rbacUserData?.ID);
    });

  const isExecutorIdExists =
    singleContractRecord?.entityMaster?.contractApprovers?.some((item: any) => {
      const executorIDs = item.Executor.split(",").map(Number);
      return executorIDs.includes(rbacUserData?.ID);
    });

  if (singleContractRecord && singleContractRecord.contractHistories) {
    data = singleContractRecord.contractHistories.map((item: any) => ({
      name: item?.RBAC_Users?.FullName,
      status: item?.status?.title,
      status_id: item?.status?.id,
      created_by: item?.created,
    }));
console.log(data,"dataaaa")

  latestContract = data?.reduce((latest: any, current: any) =>
  new Date(current.created_by) > new Date(latest.created_by)
    ? current
    : latest
);
  
  }
  console.log(latestContract,"latestContract")
  console.log(data,"dassssssssssss")
  // console.log(latestContract,"latest")
  console.log("selectedFile===", selectedFile, imageUrl);
  const zeroIndexData = data[0];
  // console.log(latestContract,"datalatestContract")

  const array = ["Requested", "Prepared", "Reviewed", "Executed"];

  const statusToMatch = latestContract?.status;
  console.log(latestContract,"aaaaaaaaaaaaaaa")
  const nextStatus = getNextIndex(statusToMatch);

  function getNextIndex(status: any) {
    const currentIndex = array.indexOf(status);
    if (currentIndex !== -1 && currentIndex < array.length - 1) {
      const nextIndex = currentIndex + 1;
      return array[nextIndex];
    } else {
      return null;
    }
  }

  const StatusColors = (status: string): string => {
    if (status === "Requested") {
      //Requested
      return "rgb(255,201,2)";
    }
    if (status === "Prepared") {
      //Prepared
      return "#d2aaf1";
    }
    if (status === "Reviewed") {
      //Reviewed
      return "#92d2ff";
    }
    if (status === "Executed") {
      //Executed
      return "#72df8a";
    }
    return "white";
  };
  //   {
  //     id: 1,
  //     name: "Morgan_Paint_INC2.docx",
  //     created_by: "Casey Hicks",
  //     updated_on: "Nov 12, 2023, 1:53 PM",
  //     status: "Requested",
  //   },
  //   {
  //     id: 2,
  //     name: "Morgan_Paint_INC2.docx",
  //     created_by: "Casey Hicks",
  //     updated_on: "Nov 12, 2023, 1:53 PM",
  //     status: "Reviewed",
  //   },
  //   {
  //     id: 3,
  //     name: "Morgan_Paint_INC2.docx",
  //     created_by: "Casey Hicks",
  //     updated_on: "Nov 12, 2023, 1:53 PM",
  //     status: "Prepared",
  //   },

  //   {
  //     id: 4,
  //     name: "Morgan_Paint_INC2.docx",
  //     created_by: "Casey Hicks",
  //     updated_on: "Nov 12, 2023, 1:53 PM",
  //     status: "Executed",
  //   },
  // ];

  const items: MenuProps["items"] = [
    {
      key: "0",
      label: (
        <a target="_blank" rel="noreferrer" href="https://www.antgroup.com">
          Download
        </a>
      ),
    },
  ];

  const tabItems: TabsProps["items"] = [
    {
      key: "1",
      label: "INFO",
      children: <InfoTab />,
    },
    {
      key: "2",
      label: "CHAT",
      children: <ChatTab />,
    },
    // {
    //   key: "3",
    //   label: "ACTIVTY",
    //   children: <ActivityTab />,
    // },
  ];

  const onChange = (key: string) => {
    console.log(key);
  };

  const onImageChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (event.target.files && event.target.files[0]) {
      const file: File = event.target.files[0];
      //   const objectURL: string = URL.createObjectURL(file);
      setSelectedFile(file);
      if (file.type === "application/pdf") {
        setImageUrl(file.name);
      } else {
        // For other file types (assuming images for simplicity)
        const objectURL: string = URL.createObjectURL(file);
        setImageUrl(objectURL);
      }
      // console.debug("File===", event.target.files[0])
    }
  };

  const handleDeleteFile = (): void => {
    setSelectedFile(undefined);
    setImageUrl("");
  };

  const clickOpenConversation = () => {
    navigate(`/conversation/${params.id}`);
  };

  const uploadDocument = async () => {
    dispatch(setLoading(true));
    if (selectedFile !== undefined) {
      let formData = new FormData();
      formData.append(
        "FolderName",
        `vendor-${singleContractRecord?.vendorID}/contract-${params.id}/${nextStatus}`
      );
      formData.append("ModifiedBy", rbacUserData?.FullName);
      formData.append("", selectedFile);
      const data = await new DocumentService().submitDocuments(formData);
      if (data?.status === 200) {
        updateContractStatus();
      } else {
        dispatch(setLoading(false));
      }
    } else {
      message.warning("File is required.");
    }
  };

  const updateContractStatus = async () => {
    const data = await new ContractService().updateContract(
      statusFinalObject,
      params.id
    );
    if (data?.status === 200) {
      setSelectedFile(undefined);
      dispatch(setLoading(false));
      dispatch(setOpenSuccessModal(true));
      dispatch(setOpenConfirmModal(false));
    } else {
      dispatch(setLoading(false));
      dispatch(setOpenConfirmModal(false));
    }
  };

  // const getDocument = async (vendorId: number) => {
  //   dispatch(setLoading(true));
  //   const body = {
  //     foldername: `vendor-${vendorId}/contract-${params.id}`,
  //   };
  //   const response = await new DocumentService().getDocuments(body);
  //   if (response?.status === 200) {
  //     dispatch(setLoading(false));
  //     setDownloadFile(response?.data);
  //   }
  // };

  const submitForNextStage = () => {
    dispatch(setOpenConfirmModal(true));
  };

  const extractSecondName = (fullString: any, separator: any) => {
    const parts = fullString.split(separator);
    if (parts.length >= 3) {
      return { secondName: parts[2] };
    } else {
      return { secondName: fullString };
    }
  };

  // const newData = DownloadFile?.map((item: any) => {
  //   const { secondName } = extractSecondName(item?.Name, "/");
  //   return {
  //     ...item,
  //     SecondName: secondName,
  //   };
  // });

  let latestFile;
  if (newData && newData.length > 0) {
    latestFile = newData.reduce((latest: any, current: any) =>
      new Date(current.LastModified) > new Date(latest.LastModified)
        ? current
        : latest
    );
  }
  console.log(newData, "newData");
  const contractColumn: ColumnType<{ [key: string]: any }>[] = [
    {
      title: "Updated By",
      // dataIndex: "progress",
      className: "tableCol",
      render: (record: MyData) => (
        <>
          <b className="pageText">{record.name}</b> <br />
          {DateUtils.getDate(record.created_by)}
        </>
      ),
    },
    {
      title: "Status",
      className: "tableCol fixing",
      render: (record: MyData) => (
        <div>
          <Tag
            color={contractStatusColors(record?.status_id)}
            className="contractTag"
          >
            {record.status}
          </Tag>
        </div>
      ),
    },
    // {
    //   title: "",
    //   // dataIndex: "progress",
    //   className: "tableCol",
    //   render: (record: MyData) => (
    //     <>
    //       <CustomButton
    //         btnName="Run Summary"
    //         outlineBtn={true}
    //         onClickFunc={downloadFile}
    //       />
    //     </>
    //   ),
    // },
    {
      title: "",
      // dataIndex: "progress",
      className: "tableCol",
      // fixed: width > 400 ? "right" : undefined,
      render: (record: MyData) => (
        <>
          {record.status !== "Requested" && newData
            ? newData.map((item: any, index: number) =>
                item.SecondName === record.status ? (
                  <a
                    key={index}
                    target="_blank"
                    rel="noreferrer"
                    href={`https://stacamparcdevncus.blob.core.windows.net/camp1/${item.Name}`}
                    download={`https://stacamparcdevncus.blob.core.windows.net/camp1/${item.Name}`}
                  >
                    <Tooltip title="Dowload">
                      <Button style={{ border: "none" }}>
                        <FaDownload size={23} style={{ color: "#00549F" }} />
                      </Button>
                    </Tooltip>
                  </a>
                ) : null
              )
            : null}
        </>
      ),
    },
  ];

  const finishFunc = () => {
    dispatch(
      setSingleListData([
        { path: "/", label: "Dashboard" },
        { path: "/tracking_list", label: "Tracking" },
      ])
    );
    navigate(-1);
    dispatch(setOpenSuccessModal(false));
  };

  useEffect(() => {
    dispatch(getSingleContractRecord(params.id as string));
    return () => {
      dispatch(setOpenSuccessModal(false));
      dispatch(setOpenConfirmModal(false));
    };
  }, [params]);

  // useEffect(() => {
  //   getDocument(singleContractRecord?.vendorID);
  // }, [singleContractRecord]);

  useEffect(() => {
    const newData = contractDocuments?.map((item: any) => {
      const { secondName } = extractSecondName(item?.Name, "/");
      return {
        ...item,
        SecondName: secondName,
      };
    });
    setNewData(newData);
  }, [contractDocuments]);

  useEffect(() => {
    const data = [
      { path: "/", label: "Dashboard" },
      { path: "/tracking_list", label: "Tracking" },
      { path: location.pathname, label: `Contract View -  ${params.id} ` },
    ];
    dispatch(setSingleListData(data));
  }, [location]);

  // const handleBackNavigation = () => {
  //   console.log("Handling back navigation...");
  //   const updatedData = [...trackingSingleData];
  //   updatedData.pop();
  //   console.log(updatedData,"updated")
  //   console.log("Updated data:", updatedData);
  //   dispatch(setSingleListData(updatedData));
  //   console.log("Dispatched setSingleListData");
  // };
  // useEffect(() => {

  //   window.addEventListener('popstate', handleBackNavigation);

  //   // return () => {
  //   //   window.removeEventListener('popstate', handleBackNavigation);
  //   // };
  // }, []);

  return (
    <div className="componentMainDiv">
      <SuccessModal
        status="success"
        btnName="Ok"
        title={
          latestContract?.status_id === 2
            ? "Thank you for uploading the Prepared Contract. The Contract is now assigned to the Reviewer. We will reach out if any questions!"
            : latestContract?.status_id === 1
            ? "Thank you for uploading the Reviewed Contract. The Contract is now routed to the Execution Cycle. We will reach out if any questions!"
            : latestContract?.status_id === 3
            ? "Thank you for completing the Execution stage. The Contract process is now finalized, and no further actions will be performed.!"
            : "no status."
        }
        onClickFun={finishFunc}
      />
      <ConfirmModal
        status="info"
        btnName="Yes"
        title="Are you sure you want to proceed?"
        subTitle="Have you checked all the versions thoroughly?"
        onClickFun={uploadDocument}
      />
      <Breadcrumb breadcrumbs={trackingSingleData} />
      <PageHeader pageHeading="Contract View">
        <CustomButton
          icon={<MdOutlineAdd size={20} />}
          btnName="Notes"
          onClickFunc={clickOpenConversation}
        />
      </PageHeader>

      <Row gutter={[16, 16]} style={{ marginTop: "2rem" }}>
        <Col xs={24} sm={24} md={24} lg={15} xl={15} xxl={15}>
          <Card>
            <div className="centerSpaceBetween" style={{ gap: "10px" }}>
              {/* <div className="alignCenter">
                <IoDocumentTextOutline size={23} />
                &nbsp;{" "}
                <div
                  style={{
                    fontWeight: "500",
                    fontSize: "20px",
                    paddingLeft: "20px",
                    color: contractStatusColors(latestContract?.status_id),
                  }}
                >
                  {latestContract?.status}
                </div>
              </div> */}
              <div className="centerSpaceBetween">
                <Space size="large">
                  <div className="vendorImageDiv alignCenter">
                    {/* {getFirstLetters(
                      singleContractRecord?.entityMaster?.entityName
                    )} */}
                    <div className="contractBuildingImg">
                      <img
                        src={building}
                        alt="Building"
                        height="100%"
                        width="100%"
                      />
                    </div>
                  </div>
                  <div className="vendorBasicInfo">
                    <div className="componentSubHeading">
                      {singleContractRecord?.entityMaster?.entityName}
                    </div>
                    <Space direction="vertical">
                      <Space wrap={true} className="pageText">
                        <div>
                          Contract Id: <b>{singleContractRecord?.id}</b>
                        </div>
                        <div>
                          Entity Id:{" "}
                          <b>{singleContractRecord?.entityMaster?.entityID}</b>
                        </div>
                      </Space>
                      <Space wrap={true} className="pageText">
                        <div>
                          Market:{" "}
                          <b>
                            {singleContractRecord?.entityMaster?.market?.title}
                          </b>
                        </div>
                        <div>
                          Region:{" "}
                          <b>
                            {singleContractRecord?.entityMaster?.region?.title}
                          </b>
                        </div>
                      </Space>
                    </Space>
                  </div>
                </Space>
                <Space></Space>
              </div>
              <Space align="center" wrap={true}>
                <div className="pageText">
                  <div>Requestor</div>
                  <div>
                    <b>{zeroIndexData?.name}</b>
                  </div>
                </div>
                <Divider type="vertical" style={{ height: "4rem" }} />
                <div className="pageText">
                  <div>Requested Date</div>
                  <div>
                    <b>
                      {zeroIndexData?.created_by
                        ? DateUtils.getDate(zeroIndexData?.created_by)
                        : "Not Available"}
                    </b>
                  </div>
                </div>
                <Divider type="vertical" style={{ height: "4rem" }} />
                {/* <div
                  style={{
                    fontWeight: "500",
                    fontSize: "20px",
                    paddingLeft: "20px",
                    color: contractStatusColors(latestContract?.status_id),
                  }}
                >
                  {latestContract?.status}
                </div> */}
                <div className="pageText">
                  <div>Status</div>
                  <div
                    style={{
                      color: contractStatusColors(latestContract?.status_id),
                    }}
                  >
                    <b>{latestContract?.status}</b>
                  </div>
                </div>
              </Space>
            </div>
          </Card>

          <br />
          {/* Upload Section */}
          <PermissionWrapper Scode="mpor_02" rightsName="Add">
            <div>
              {singleContractRecord?.contractHistories &&
              singleContractRecord?.contractHistories[3] ? null : (
                <>
                  <span className="pageText">UPLOAD FILE</span>
                  <br />
                  <div>
                    {imageUrl ? (
                      <div
                        className="contractUploadedFileMainDiv"
                        style={{ padding: "10px" }}
                      >
                        <div id="file-upload">
                          {selectedFile &&
                          selectedFile?.type === "application/pdf" ? (
                            <div className="contractFileUploadDiv">
                              <img
                                src={pdfImagePlaceholder}
                                alt="Contract-file"
                                height="90%"
                                width="90%"
                              />
                            </div>
                          ):selectedFile?.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ? (
                            <div className="contractFileUploadDiv">
                              <img
                                src={excel}
                                alt="Excel-file"
                                height="90%"
                                width="90%"
                              />
                            </div>)
                          : selectedFile?.type === "text/plain" ||
                            "application/msword" ? (
                            <div className="contractFileUploadDiv">
                              <img
                                src={docImagePlaceholder}
                                alt="Contract-file"
                                height="90%"
                                width="90%"
                              />
                            </div>

                          ) 
                          : selectedFile?.type === "image/png" ? (
                            <Flex
                              vertical={true}
                              gap={"2px"}
                              className="contractFileUploadDiv"
                            >
                              <img
                                src={imageUrl}
                                alt="Contract-file"
                                height="100%"
                                width="100%"
                              />
                            </Flex>
                          ) : null}
                        </div>
                        <Space align="center">
                          <span className="pageText">
                            <center>
                              <b>{selectedFile ? selectedFile.name : "None"}</b>
                            </center>
                          </span>
                          <RiDeleteBin2Line
                            size={20}
                            onClick={handleDeleteFile}
                            className="fileDeleteBtn"
                          />
                        </Space>
                      </div>
                    ) : null}

                    {imageUrl ? null : (
                      <div
                        style={{
                          width: "100%",
                          marginTop: "2rem",
                        }}
                      >
                        <label
                          className="contractUploadView alignCenter"
                          htmlFor="file-upload"
                        >
                          <div>
                            <center>
                              <InboxOutlined style={{ fontSize: "30px" }} />
                            </center>
                            <center>Upload</center>
                          </div>
                        </label>
                      </div>
                    )}
                    <input
                      id="file-upload"
                      type="file"
                      style={{ display: "none" }}
                      accept="application/msword,
                      text/plain, application/pdf"
                      onChange={onImageChange}
                    />
                  </div>
                </>
              )}
            </div>
          </PermissionWrapper>

          <Spin spinning={doumentLoading}>
            <br />
            {/* All Version Section */}
            <div>
              <span className="pageText">All VERSIONS</span>
              <TableWidget
                dataSource={data}
                columns={contractColumn}
                getRowClassName={false}
                xScroll={375}
              />
            </div>
          {/* contrat type field */}
          <br/>
          <div>
      {singleContractRecord?.contractFields_Details && singleContractRecord?.contractFields_Details.length > 0 ? (
        <>
          <div>
            {/* <span className="pageText">CONTRACT FIELDS</span> */}
            <br />
            <br />
            <Card>
              <ContractTypeFields />
            </Card>
          </div>
        </>
      ) :(
  null
      )}
    </div>
        
  {/* contrat type field */}
            <br />
            {latestFile ? (
              <div>
                <span className="pageText">LATEST VERSION</span>
                <br />
                <br />
                <Card>
                  <div>
                    <Row gutter={[16, 16]}>
                      <Col xs={9} sm={7} md={6} lg={6} xl={5} xxl={5}>
                        <div className="contractImageDiv">
                          <img
                            src={
                              latestContract?.status_id === 1
                                ? contractImagePrepared
                                : latestContract?.status_id === 3
                                ? contractImageReviewed
                                : contractImageExecuted
                            }
                            alt="file"
                            height="100%"
                            width="100%"
                          />
                        </div>
                      </Col>

                      {/* ------For Mobile View--------- */}
                      <Col
                        xs={15}
                        sm={9}
                        md={9}
                        lg={9}
                        xl={9}
                        xxl={9}
                        className="contractDatesColMob"
                      >
                        <div className="alignCenter">
                          <Divider
                            type="vertical"
                            style={{ height: "10rem" }}
                          />
                          <div className="pageText">
                            <div>Update</div>
                            <div>
                              <b>
                                {DateUtils.getDate(latestFile.LastModified)}
                              </b>
                            </div>
                            <br />
                            <div>Created By</div>
                            <div>
                              <b>{latestFile.ModifiedBy}</b>
                            </div>
                          </div>
                        </div>
                      </Col>
                      {/* ------------------------------- */}

                      <Col xs={24} sm={8} md={9} lg={9} xl={10} xxl={10}>
                        <div className="pageText contractNameDiv">
                          <div className="contractNameDiv">
                            <Tag
                              color={StatusColors(latestFile.SecondName)}
                              className="contractTag"
                            >
                              {latestFile.SecondName}{" "}
                            </Tag>
                          </div>
                          <br />
                          <div>
                            <b>{latestFile?.Name}</b>
                          </div>

                          <br />
                          <Flex gap="middle">
                            <a
                              target="_blank"
                              rel="noreferrer"
                              href={`https://stacamparcdevncus.blob.core.windows.net/camp1/${latestFile.Name}`}
                              download={`https://stacamparcdevncus.blob.core.windows.net/camp1/${latestFile.Name}`}
                            >
                              <CustomButton
                                btnName="Download"
                                // onClickFunc={downloadFile}
                                size="small"
                              />
                            </a>
                            {/* <CustomButton
                          btnName="Run Summary"
                          outlineBtn={true}
                          onClickFunc={downloadFile}
                          size="small"
                        /> */}
                          </Flex>
                        </div>
                      </Col>
                      <Col
                        xs={12}
                        sm={9}
                        md={9}
                        lg={9}
                        xl={9}
                        xxl={9}
                        className="contractDatesCol"
                      >
                        <div className="alignCenter">
                          <Divider
                            type="vertical"
                            style={{ height: "10rem" }}
                          />
                          <div className="pageText">
                            <div>Update</div>
                            <div>
                              <b>
                                {DateUtils.getDate(latestFile.LastModified)}
                              </b>
                            </div>
                            <br />
                            <div>Created By</div>
                            <div>
                              <b>{latestFile.ModifiedBy}</b>
                            </div>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </Card>
              </div>
            ) : (
              ""
            )}

          </Spin>
     

        </Col>



        <Col xs={24} sm={24} md={24} lg={9} xl={9} xxl={9}>
          <Card className="contractTabCard">
            <Tabs
              defaultActiveKey="1"
              items={tabItems}
              onChange={onChange}
              indicatorSize={(origin) => origin}
              size="small"
            />
          </Card>
        </Col>

      <PermissionWrapper Scode="mpor_02" rightsName="Add">
        {latestContract?.status_id === 2 ? (
          <>
            {isPreparerIdExists && (
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <Flex justify="end" gap={"small"}>
                  <>
                    <CustomButton
                      onClickFunc={submitForNextStage}
                      loading={loading}
                      btnName="Submit"
                      disabled={selectedFile ? false : true}
                    />
                  </>
                </Flex>
              </Col>
            )}
          </>
        ) : latestContract?.status_id === 1 ? (
          <>
            {isReviewerIdExists && (
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <Flex justify="end" gap={"small"}>
                  <>
                    <CustomButton
                      onClickFunc={submitForNextStage}
                      loading={loading}
                      btnName="Submit"
                      disabled={selectedFile ? false : true}
                    />
                  </>
                </Flex>
              </Col>
            )}
          </>
        ) : latestContract?.status_id === 3 ? (
          <>
            {isExecutorIdExists && (
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <Flex justify="end" gap={"small"}>
                  <>
                    <CustomButton
                      onClickFunc={submitForNextStage}
                      loading={loading}
                      btnName="Submit"
                      disabled={selectedFile ? false : true}
                    />
                  </>
                </Flex>
              </Col>
            )}
          </>
        ) : (
          latestContract?.status_id === 4 && null
        )}
        </PermissionWrapper>
      </Row>
    </div>
  );
};

export default ContractView;

import React, { useEffect, useRef, useState } from "react";
import PageHeader from "../../components/PageHeader";
import { Card, Divider, Dropdown, MenuProps, Space, Spin, Tag } from "antd";
import CustomButton from "../../components/shared-components/CustomButton";
import { BsChevronDown } from "react-icons/bs";
import "./VendorDetails.css";
import { TbDots } from "react-icons/tb";
import { GoDotFill } from "react-icons/go";
import VendorTab from "./components/VendorTabs/VendorTab";
import COITab from "./components/VendorTabs/COITab";
import ContractsTab from "./components/VendorTabs/ContractsTab";
import DocumentTab from "./components/VendorTabs/DocumentTab";
import { statusColors, statusDotColors } from "../../utils/StatusUtils";
import { useLocation, useParams } from "react-router-dom";
import VendorService from "../../services/VendorService";
import { useDispatch, useSelector } from "react-redux";
// import {
//   setVendorDetail,
// } from "../../redux/slices/VenodrSlice";
import EditVendorDetailModal from "./components/EiditVendorDetailModal/EditVendorDetailModal";
import { getFirstLetters } from "../../utils/NameUtils";
import { setOpenEditVendorModal } from "../../redux/slices/ModalSlice";
import {
  getVendorContracts
} from "../../redux/actions/VendorActions";
import { tabList } from "./utils/VariableCons";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { UseSelector } from "react-redux/es/hooks/useSelector";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import PermissionWrapper from "../../auth/PermissionWrapper";
import Item from "antd/es/list/Item";
import { setActiveMenus } from "../../redux/slices/NavigationSlice";
import { getVendorDetail } from '../../redux/actions/VendorActions';

interface TabListObject {
  id: number;
  name: string;
}

const VendorDetails = () => {
  const dispatch = useDispatch();
  const params = useParams();
  const dispatchAction = useAppDispatch();
  const [tabData, setTabData] = useState<TabListObject | null>();
  const vendorDetail = useSelector((state: any) => state.vendor.vendorDetail);
  console.log(vendorDetail, "vendorDetail")
  const isLoading = useSelector((state: any) => state.vendor.isLoading);
  const location = useLocation();
  const items: MenuProps["items"] = [
    {
      label: (
        <span
          onClick={() => {
            dispatchAction(getVendorDetail(params.id as string));
            dispatch(setOpenEditVendorModal(true));
          }}
        >
          Edit
        </span>
      ),
      key: "0",
    },
  ];
  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );
  console.log(trackingSingleData,"trackingSingleData")
  const [activeTab, setActiveTab] = useState(0);
  const tabHeaderRef = useRef<HTMLDivElement>(null);

  const handleTabClick = (index: number, data: any) => {
    setActiveTab(index);
    tabHeaderRef.current?.children[index].scrollIntoView({
      behavior: "smooth",
      inline: "center",
    });
    setTabData(data);
  };

  useEffect(() => {
    setTabData(tabList[0]);
    dispatch(setActiveMenus(2))
    dispatchAction(getVendorDetail(params.id as string));
    dispatchAction(getVendorContracts(params.id as string));
  }, []);
   
  useEffect(() => {
  
    const data = [
      { path: "/", label: "Dashboard" },
      { path: "/vendor_management", label: "Vendor Management" },
      { path: location.pathname, label: `${vendorDetail?.name}` },
    ];
    dispatch(setSingleListData(data));
  }, [location,vendorDetail]);
  return (
    <Spin tip="Loading..." spinning={isLoading}>
      <div className="componentMainDiv">
        <Breadcrumb breadcrumbs={trackingSingleData} />
        <EditVendorDetailModal />

        <PageHeader pageHeading={vendorDetail?.legalName ?? "Legal Name"}>
          {/* <Space>
            <CustomButton afterIcon={<BsChevronDown />} btnName={"Active"} />
          </Space> */}
        </PageHeader>
        <br />
        <Card>
          <div className="centerSpaceBetween">
            <Space size="large">
              <div className="vendorImageDiv alignCenter">
                {getFirstLetters(vendorDetail?.name)}
              </div>
              <div className="vendorBasicInfo">
                <div className="componentSubHeading">{vendorDetail?.name}</div>
                <div>
                  <Space className="pageText">
                    <div>
                      Contracts: <b>
                        {
                          vendorDetail?.contracts?.length

                        }


                      </b>
                    </div>
                  </Space>
                </div>
              </div>
            </Space>
            <Space>
              <Tag
                color={statusColors(vendorDetail?.isActive)}
                className="statusTag"
              >
                {/* <GoDotFill color={statusDotColors(vendorDetail?.isActive)} />{" "} */}
                {vendorDetail?.isActive ? "Active" : "Inactive"}
              </Tag>
              <Divider type="vertical" style={{ height: "2rem" }} />
              <PermissionWrapper Scode="mven_01" rightsName="Edit">
                <Dropdown
                  menu={{
                    items,
                  }}
                  trigger={["click"]}
                  placement="bottomRight"
                >
                  <TbDots
                    onClick={(e) => e.preventDefault()}
                    style={{ cursor: "pointer" }}
                  />
                  {/* <CustomButton size="small" outlineBtn={true} icon={<TbDots />} onClickFunc={handleDropDown} /> */}
                </Dropdown>
              </PermissionWrapper>
            </Space>
          </div>
          <div>
            <div className="tabs">
              <div className="tab-header" ref={tabHeaderRef}>
                {tabList.map((tab, index) => (
                  <div
                    key={index}
                    className={`tab-item ${activeTab === index ? "active" : ""
                      }`}
                    onClick={() => handleTabClick(index, tab)}
                  >
                    {tab.name}
                  </div>
                ))}
              </div>
            </div>
            <div>
              {tabList.map((tab) => (
                <div key={tab.id}>
                  {tabData?.id === tab.id && tab.component}
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </Spin>
  );
};

export default VendorDetails;

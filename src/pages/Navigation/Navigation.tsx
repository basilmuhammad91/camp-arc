import React, { useState, useEffect } from "react";
import {
  Drawer,
  Menu,
  Row,
  Col,
  Typography,
  Space,
  Badge,
  Card,
  Avatar,
  Button,
  Dropdown,
  Flex,
  Skeleton,
  Divider,
} from "antd";
import campLogo from "../../assets/images/BmrCamp.svg";
import "./Navigation.css";
import {
  BellOutlined,
  CaretDownOutlined,
  DownOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { AiOutlineMenuUnfold } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import type { MenuProps } from "antd";

import { useSelector } from "react-redux";
import DrawerMenu from "./components/DrawerMenu";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { setNavDrawerOpen } from "../../redux/slices/DrawerSlice";
import { setLoginState } from "../../redux/slices/LoginSignupSlice";
import { useMsal } from "@azure/msal-react";
import { azureLoginUrl, loginRequest, msalConfig } from "../../authConfig";
import { purgeData } from "../../redux/store";
import { getFirstLetters } from "../../utils/NameUtils";
import { notAvailable } from "../../utils/CommonUtils";
import { getPortalNavigation } from "../../redux/actions/NavigationAction";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import { IoIosLogOut } from "react-icons/io";
import CustomButton from "../../components/shared-components/CustomButton";
import { Input } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { UseSelector } from "react-redux/es/hooks/useSelector";
import GetHelpService from "../../services/GetHelpService";
import NavigationService from "../../services/NavigationService";
import { transformJson } from "./utils/TransformJson";
import { setActiveMenus, setTranformNavigation } from "../../redux/slices/NavigationSlice";
import { setContractTrackingList } from "../../redux/slices/ContractSlice";
import { setLoading } from "../../redux/slices/LoadingSlice";

// import 'antd/dist/antd.css';
type MenuItem = Required<MenuProps>["items"][number];

interface MenuItem2 {
  id: number;
  label: string | React.ReactNode;
  item?: MenuDataItem[];
  func?: (data: { key: React.Key }) => void;
}

interface MenuDataItem2 {
  [key: string]: any;
}

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: "group"
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    type,
  } as MenuItem;
}

// const items2: MenuProps["items"] = [
//   getItem("Portal", "sub1", null, [
//     getItem(
//       null,
//       "g1",
//       null,
//       [
//         getItem(<Link to="/">Dashboard</Link>, "1"),
//         getItem(<Link to="/tracking_list">Tracking</Link>, "2"),
//       ],
//       "group"
//     ),
//   ]),
//   // getItem("Report", "sub2", null, [
//   //   getItem(
//   //     null,
//   //     "g2",
//   //     null,
//   //     [getItem(<Link to="">Report Details</Link>, "3")],
//   //     "group"
//   //   ),
//   // ]),
//   getItem("Vendor", "sub3", null, [
//     getItem(
//       null,
//       "g3",
//       null,
//       [getItem(<Link to="/vendor_management">Vendor Management</Link>, "4")],
//       "group"
//     ),
//   ]),
//   { type: "divider" },
//   getItem("Setting", "sub4", null, [
//     getItem(
//       null,
//       "g4",
//       null,
//       [getItem(<Link to="/add_contract_type">+ Contract Type</Link>, "4")],
//       "group"
//     ),
//   ]),
//   getItem(
//     null,
//     "g5",
//     null,
//     [
//       // getItem(<Link to="/">Settings</Link>, "5"),
//       getItem(<Link to="/">Help</Link>, "6"),
//     ],
//     "group"
//   ),
// ];

interface MenuDataItem {
  key: React.Key;
  label: React.ReactNode;
  target: string;
}

// const portalItems: MenuDataItem[] = [
//   {
//     key: "1",
//     label: "Dashboard",
//     target: "/",
//   },
//   {
//     key: "2",
//     label: "Tracking",
//     target: "/tracking_list",
//   },
// ];

// const reportItems: MenuDataItem[] = [
//   {
//     key: "1",
//     label: "item1",
//     target: "",
//   },
// ];

// const vendorItems: MenuDataItem[] = [
//   {
//     key: "1",
//     label: "Vendor Management",
//     target: "/vendor_management",
//   },
// ];

// const settingItems: MenuDataItem[] = [
//   {
//     key: "1",
//     label: "+ Contract Type",
//     target: "/add_contract_type",
//   },
// ];

function Navigation() {
  const url = window.location.href;
  console.debug("Params===", url);
  // const [activeMenu, setActiveMenu] = useState<number | undefined>();
  const [filteredData, setFilteredData] = useState([]);
  const [wordEntered, setWordEntered] = useState("");
  const [categories, setCategories] = useState<
    { [key: string]: any }[] | undefined
  >([]);
  // const [selectedMenu, setSelectedMenu] = useState<{ [key: string]: any }[] | undefined>([]);
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  console.log(rbacUserData,"rbacUserData")
//   useEffect(() => {
//     if(rbacUserData === null ){
// // navigate('/login')
// navigate(-1)
//     }
   

//   }, [])
  
  // const [clickedPaths, setClickedPaths] = useState<
  //   Array<{ path: string; label: string }>
  // >([]);
  // const [openDropDown, setOpenDropDown] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const navigationList = useSelector(
    (state: any) => state.navigation.navigationList
  );
  const isLoadingNav = useSelector((state: any) => state.navigation.isLoading);
  const transformNavigation = useSelector(
    (state: any) => state.navigation.transformNavigation
  );
  const activeMenus=useSelector((state: any) =>state.navigation.activeMenu)
  console.log(transformNavigation,"transformNavigation")
  const navDrawerOpen = useSelector((state: any) => state.drawer.navDrawerOpen);
  const showDrawer = () => {
    dispatch(setNavDrawerOpen(true));
  };
  const [showSearchField, setShowSearchField] = useState(false);

  const toggleSearchField = async() => {
    setShowSearchField(!showSearchField);
    console.log("areeshaaaaaaaaaaaaaaa")
    const data = await new GetHelpService().getHelpData("contractList", {});

    if (data?.status === 200) {
     dispatch(setContractTrackingList(data?.data?.value))
    }
  };
  const contractTrackingList = useSelector(
    (state: any) => state.contract.contractTrackingList
  );
  const closeSearchField = () => {
    setShowSearchField(false);
    setFilteredData([]);
    
  };
  const onClose = () => {
    dispatch(setNavDrawerOpen(false));
  };

  const onClickMenu = (data: any) => {
    dispatch(setActiveMenus(data.id))
    // setActiveMenu(data.id);
    setCategories(data.Categories);
    console.debug("category====", data.Categories);
  };

  // const createHandleClick =
  //   (items: MenuDataItem2[]) =>
  //   ({ key }: { key: React.Key }) => {
  //     const { target,label } =
  //       items.find((item, index) => `tmp-${index}` === key) || {};
  //     // console.debug("abbas", key, items, target);
  //     console.log(items,target,key,'kkkkk')
  //     if (target) {
  //       navigate(target);
  //       const clickedIndex = clickedPaths.findIndex((path) => path.path === String(target));;

  //       if (clickedIndex !== -1) {
  //         setClickedPaths((prevPaths: any) => prevPaths.slice(0, clickedIndex + 1));
  //       } else {

  //         setClickedPaths((prevPaths: any) => [...prevPaths, { path: target, label: label }]);
  //       }

  //       // setClickedPaths((prevPaths:any) => [
  //       //   ...prevPaths,
  //       //   { path: target, label: label }
  //       // ]);
  //      }

  //   };
  //   const createHandleClick =
  //   (items: MenuDataItem2[]) =>
  //   ({ key }: { key: React.Key }) => {
  //     const { target, label } =
  //       items.find((item, index) => `tmp-${index}` === key) || {};
  // console.log(target,items,'target')

  //     if (target) {
  //       navigate(target);

  //       const clickedIndexByPath = clickedPaths.findIndex((path) => path.path === String(target));

  //      console.log(clickedIndexByPath,'clickpath')

  //       if (clickedIndexByPath !== -1) {

  //         setClickedPaths((prevPaths: any) => prevPaths.slice(0, clickedIndexByPath + 1));
  //       } else {

  //         setClickedPaths((prevPaths: any) => [...prevPaths, { path: String(target), label:String(label) }]);
  //       }

  //     }
  //   };

  const createHandleClick =
    (items: MenuDataItem2[]) =>
    ({ key }: { key: React.Key }) => {
      const { target, label, id, item } =
        items.find((item, index) => `tmp-${index}` === key) || {};
      // console.log("Target====", target, label, id, key, items);
      // console.log(
      //   "Target2=====",
      //   categories?.filter((data: any) => data.id === id)
      // );
      // setSelectedMenu(categories?.filter((data:any)=> data.id === id))

      if (target) {
        navigate(target);
        // const clickedIndexByPath = clickedPaths.findIndex(
        //   (path) => path.path === String(target)
        // );
        // if (clickedIndexByPath !== -1) {
        //   // setClickedPaths(
        //   //   (prevPaths: any) =>
        //   //   prevPaths.slice(0, clickedIndexByPath + 1)
        //   // );
        //   dispatch(setSingleListData((prevPaths: any) =>
        //   prevPaths.slice(0, clickedIndexByPath + 1)
        // ))
        // } else {
        //   // setClickedPaths(
        //   //   [
        //   //   { path: "/", label: "Dashboard" },
        //   //   { path: String(target), label: String(label) },
        //   // ]
        //   // );
        //   dispatch(setSingleListData( [
        //     { path: "/", label: "Dashboard" },
        //     { path: String(target), label: String(label) },
        //   ]));
        // }
      }
    };
  //   {
  //     label: "Portals",
  //     id: 1,
  //     item: portalItems,
  //     func: handlePortalClick(portalItems),
  //   },
  //   // {
  //   //   label: "Reports",
  //   //   id: 2,
  //   //   item: reportItems,
  //   //   func: handleReportClick,
  //   // },
  //   {
  //     label: "Vendor CRM",
  //     id: 3,
  //     item: vendorItems,
  //     func: handleVendorClick,
  //   },
  //   {
  //     label: "Settings",
  //     id: 4,
  //     item: settingItems,
  //     func: handleSettingClick,
  //   },
  //   // {
  //   //   label: <Link to="/">Help</Link>,
  //   //   id: 5,
  //   // },
  // ];

  const onClickLogout = () => {
    localStorage.clear();
    purgeData();
    window.location.reload();
  };

  const items: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <div>
          <Space direction="vertical">
            <Flex
              justify="center"
              className="componentSubHeading"
              style={{ width: "100%" }}
            >
              <center>{notAvailable(rbacUserData?.FullName)}</center>
            </Flex>
            <div> {notAvailable(rbacUserData?.Email)}</div>
            <Flex justify="end" gap="small" onClick={() => onClickLogout()}>
              <CustomButton btnName="Logout" icon={<IoIosLogOut size={21} />} />
            </Flex>
          </Space>
        </div>
      ),
      className: "navDropDown",
    },
  ];
  const searchFilter=(value:any)=>{
console.log(value.target.value,"string")
const searchWord=value.target.value
setWordEntered(searchWord);
const newFilter = contractTrackingList?.filter((value:any) => {
  return (
    (value.entityName && value.entityName.toLowerCase().includes(searchWord.toLowerCase())) ||
    ((typeof value.id === 'string' || typeof value.id === 'number') && value.id.toString().includes(searchWord))
);

  
});
console.log(newFilter,"filter")
if (searchWord === "") {
  setFilteredData([]);
} else {
  setFilteredData(newFilter);
}
  }
const closeFilter=()=>{
  setShowSearchField(false);
    setFilteredData([]);
    
    dispatch(setLoading(true))
}
  useEffect(() => {
    const handleResizeWindow = () => {
      // console.log("inner width===", window.innerWidth);
      if (window.innerWidth > 992) {
        dispatch(setNavDrawerOpen(false));
      }
    };

    window.addEventListener("resize", handleResizeWindow);

    return () => {
      window.removeEventListener("resize", handleResizeWindow);
    };
  }, []);
const active=()=>{
  // setActiveMenu(1);
  dispatch(setActiveMenus(1))
}
  // useEffect(() => {
  //   dispatch(setSingleListData(clickedPaths));
  // }, [clickedPaths]);

  useEffect(() => {
    const transformNavigation = transformJson(navigationList);
    dispatch(setTranformNavigation(transformNavigation));
  }, [navigationList]);

  const decodedToken = useSelector((state: any) => state.user.decodedToken);

  useEffect(() => {
    const body = {
      uid: decodedToken?.sub,
    };
    dispatch(getPortalNavigation(body));
  }, []);

  return (
    <div style={{ backgroundColor: "white" }} className="navMainDiv">
      {/* ---------Drawer for mobile responsive menu-------- */}
      <Drawer
        placement="left"
        onClose={onClose}
        open={navDrawerOpen}
        className="navDrawer"
      >
        <DrawerMenu menuItems={transformNavigation} />
        <br />
        <Card style={{ backgroundColor: "silver" }}>
          <Flex align="center" gap={"small"} vertical={true}>
            <Avatar size={70} alt="UK">
              UK
            </Avatar>
            <b>{notAvailable(rbacUserData?.FullName)}</b>
            <CustomButton
              btnName="Logout"
              icon={<IoIosLogOut size={21} />}
              onClickFunc={() => onClickLogout()}
            />
          </Flex>
        </Card>
      </Drawer>

      {/* ------Navigation for desktop------- */}
      <Row
        align="middle"
        className="desktopNav"
        style={{ borderBottom: "1px solid silver" , height: "4.5rem"}}
      >
        <Col md={5} lg={5} xl={5} xxl={5}>
          <div className="naviLogo">
           
            <Link to={"/"} onClick={active}>
              <img src={campLogo} alt="CAMP_Logo" height="100%" width="100%" />
            </Link>
          </div>
        </Col>
        <Col md={17} lg={17} xl={17} xxl={17} >
          <div className="navMenuItemsMainDiv">
            
            <div className="navMenuItemsDiv">
              {isLoadingNav ? (
                <Space>
                  <Skeleton.Button active size="small" />
                  <Skeleton.Button active size="small" />
                  <Skeleton.Button active size="small" />
                  <Skeleton.Button active size="small" />
                  <Skeleton.Button active size="small" />
                </Space>
              ) : (
                <>
                  {transformNavigation?.map((data: any) => (
                    <Space key={data.id}>
                      {/* <>{console.log("ttttt===", selectedMenu?.map((data:any) => data))}</> */}
                      <Dropdown
                        menu={{
                          items: data.Categories,
                          selectable: false,
                          onClick: createHandleClick(data.Categories),
                        }}
                        trigger={["click"]}
                        key={data.id}
                      >
                        <Link to={data.target === "" ? "#" : data.target}>
                          <Typography.Text
                            className={
                              activeMenus === data.id
                                ? "navActiveMenuTextColor"
                                : "navMenuTextColor"
                            }
                            onClick={() => onClickMenu(data)}
                          >
                            <Space>
                              {data.name}
                              {data.Categories.length === 0 ? null : (
                                <DownOutlined style={{ fontSize: "10px" }} />
                              )}
                            </Space>
                          </Typography.Text>
                        </Link>
                      </Dropdown>
                    </Space>
                  ))}
                </>
              )}
              {/* <Link to={"/add_users"}>
                <Typography.Text className={"navMenuTextColor"}>
                  <Space>Users</Space>
                </Typography.Text>
              </Link> */}
            </div>
            <div className="navMenuIconsDiv" >
              {/* <span>
                <SearchOutlined />
              </span> */}
              <div className="search-container" style={{width:'100%'}}>
                <span
                  onClick={toggleSearchField}
                  style={{
                    display: showSearchField ? "none" : "block",
                    cursor: "pointer",
                  
                  }}
                >
                 
                  <SearchOutlined />
                </span>
                {showSearchField ? (
                  <Space>
                    <Button
                      type="text"
                      icon={<CloseOutlined />}
                      onClick={closeSearchField}
                    />
                    <div >
                      <Input
                        placeholder="Search..."
                        style={{ width: "100%"}}
                        size="large"
                        onChange={searchFilter}
                      />
                         {filteredData.length != 0 && (
        <div className="dataResult">
          {filteredData?.map((value:any) => {
            return (
              <>
              <Link to={`/tracking_list/${value?.id}`}   className="dataItem" onClick={closeFilter}>
              <div style={{display:'flex',flexDirection:'column',marginLeft:'10px'}}>
                <p>{value?.entityName} </p>
              <div className="searchFields">
                <div style={{display:'flex'}}>
                <div style={{flex:'50%'}}>Entity Id: {value?.entityID}</div>
                <div style={{flex:'50%'}}>Vendor Name:{value?.vendorName}</div>
                </div>
                <div style={{display:'flex'}}>
                <div style={{flex:'50%'}}>Contract Type:{value?.contractType}</div>
                <div style={{flex:'50%'}}>Amount:{value?.contractAmount}</div>
                </div>
               
                </div>
                </div>
              </Link>
               <Divider style={{color:'yellow',backgroundColor:'silver'}}/>
               </>
            );

          })}
          </div>
)}
                    </div>
                 
                  </Space>
                ) : (
                  ""
                )}
              </div>
              {/* <span>
                <Badge size="small" color="#FF2E00" dot={true} offset={[-8, 5]}>
                  <BellOutlined className="navMenuIconsDiv" />
                </Badge>
              </span> */}
            </div>
          </div>
        </Col>
        <Col md={2} lg={2} xl={2} xxl={2}>
          <div className="navProfileMainDiv">
            <div className="navProfileInnerDiv">
              {/* <Avatar
                style={{
                  backgroundColor: "#00549F",
                  color: "white",
                }}
              >
                {getFirstLetters(notAvailable(rbacUserData?.FullName) )}
              </Avatar> */}
              {/* <span className="navMenuTextColor">{notAvailable(rbacUserData?.FullName)}</span>
              <span>
                <CaretDownOutlined />
              </span> */}
              <Dropdown
                menu={{ items }}
                placement="bottomRight"
                className="navDropDown"
                trigger={["click"]}
              >
                <Space direction="vertical" size={16}>
                  <Avatar size={50}>
                    {getFirstLetters(notAvailable(rbacUserData?.FullName))}
                  </Avatar>
                </Space>
                {/* <span className="navMenuTextColor">{notAvailable(rbacUserData?.FullName)}</span> */}
                {/* <span>
                <CaretDownOutlined />
              </span>  */}
              </Dropdown>
            </div>
          </div>
        </Col>
      </Row>

      {/* -------Navigation for mobile--------- */}
      <Row
        justify="center"
        className="mobileNav"
        style={{ borderBottom: "1px solid silver" , height: "4rem"}}
      >
        <Col xs={4} sm={4} md={2} lg={2} xl={2} xxl={2}>
          <div className="navMenuBtnDiv">
            <Button className="navMenuBtn" onClick={showDrawer}>
              <AiOutlineMenuUnfold size={23} />
            </Button>
          </div>
        </Col>
        <Col xs={15} sm={15} md={17} lg={17} xl={17} xxl={17}>
          <div className="naviLogoMob">
            <Link to={"/"}>
              <img src={campLogo} alt="CAMP_Logo" height="100%" width="100%" />
            </Link>
          </div>
        </Col>

        <Col xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              height: "4.5rem",
            }}
          >
            <Dropdown menu={{ items }} placement="bottom">
              <Space size={16}>
                <Avatar size={50}>
                  {getFirstLetters(notAvailable(rbacUserData?.FullName))}
                </Avatar>
              </Space>
            </Dropdown>
          </div>
        </Col>
      </Row>
      
    </div>
  );
}

export default Navigation;

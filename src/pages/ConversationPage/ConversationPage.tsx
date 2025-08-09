import React, { useEffect, useState } from "react";
import { Avatar, Button, Card, Col, Flex, Input, Row, Space } from "antd";
import "./Conversation.css";
import { CloseOutlined, SearchOutlined } from "@ant-design/icons";
import { MdOutlineAdd } from "react-icons/md";
import {
  AiOutlineCamera,
  AiOutlinePaperClip,
  AiOutlineSend,
} from "react-icons/ai";
import { CiFaceSmile } from "react-icons/ci";
import ThreadsWidget from "../../components/ThreadsWidget";
import CreateThreadModal from "./components/CreateThreadModal";
import { useDispatch, useSelector } from "react-redux";
import {
  setOpenCreateThreadModal,
  setOpenModal,
} from "../../redux/slices/ModalSlice";
import PageHeader from "../../components/PageHeader";
import { useAppDispatch } from "../../utils/ReduxUtils";
import { Outlet, useLocation, useParams } from "react-router-dom";
import { getAllThreadsById } from "../../redux/actions/ConversationActions";
import ChatRoom from "./components/ChatRoom";
import {
  setActiveChat,
  setAllThread,
  setSelectedThread,
} from "../../redux/slices/ConversationSlice";
import { setUserAction } from "../../redux/slices/UserSlice";
import { setSingleListData } from "../../redux/slices/BreadCrumbSlice";
import Breadcrumb from "../BreadCrumb/BreadCrumb";
import selectImg from "../../assets/images/selectThread.png";
import { getRbacUserById } from "../../redux/actions/UserActions";

export const chatList = [
  {
    id: 1,
    title: "Reviewing contractor bids",
    persons: ["Syed Talha", "Abbas", "Moiz"],
    message:
      "Discussing the progress on the new luxury apartment complex development downtown. How is permitting coming along? What is the latest on securing financing? What is the expected completion timeline?",
    duration: "4 days ago",
  },
  {
    id: 2,
    title: "Analyzing lease renewals",
    persons: ["Alex", "John", "Zain"],
    message:
      "Design proposals for the warehouse redevelopment project. Which architectural firm's plans align closest to our vision? What build-out costs are involved? What is the projected lease rate per square foot?",
    duration: "7 days ago",
  },
  {
    id: 3,
    title: "Negotiating purchase agreements",
    persons: ["Alex", "John", "Zain"],
    message:
      "Potential acquisition of a commercial office building. What are the pros and cons? How does it fit our investment criteria? What is the occupancy rate and tenant mix? What renovations would be required?",
    duration: "12 days ago",
  },
];

const ConversationPage = () => {
  const dispatch = useAppDispatch();
  const params = useParams();
  const location = useLocation();
  const selectedThread = useSelector(
    (state: any) => state.conversation.selectedThread
  );
  console.log(selectedThread,"selectedThread")
  // const allThreads = useSelector(
  //   (state: any) => state.conversation.allThreads
  // );

  // console.log("allThreads",allThreads)

  const trackingSingleData = useSelector(
    (state: any) => state.BreadCrumb.singleListData
  );
  const decodedToken = useSelector((state: any) => state.user.decodedToken);
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  console.log(rbacUserData,"rbac")
  useEffect(() => {
    const rbacUser = {
      name: "findUserByAzID",
      filters: {
        azobjectid: decodedToken?.sub,
      },
    };
    dispatch(getRbacUserById(rbacUser));
    
    // dispatch(getAllThreadsById({name:"conversationByContractID", filters:{"contractID":params.id}}));
    dispatch(
      getAllThreadsById({
        name: "conversationByContractID",
        filters: { contractID: params.id ,azobjectid:rbacUserData?.AzObjectId},
      })
    );
  }, []);
  useEffect(() => {
    return () => {
      dispatch(setActiveChat(0));
      dispatch(setUserAction(null));
      dispatch(setSelectedThread({}));
    };
  }, []);
  useEffect(() => {
    const data = [
      {
        path: `/tracking_list/${params.id}`,
        label: `Contract View -  ${params.id} `,
      },
      { path: location.pathname, label: "Conversation" },
    ];
    dispatch(setSingleListData(data));
  }, [location]);

  const activeChat = useSelector((state: any) => state.conversation.activeChat);
  return (
    <div className="componentMainDiv">
      <Breadcrumb breadcrumbs={trackingSingleData} />
      <CreateThreadModal />
      <PageHeader pageHeading="Conversation">
        {/* <Avatar.Group>
          <Avatar icon="A" style={{ backgroundColor: "red" }} />
          <Avatar icon="X" style={{ backgroundColor: "orange" }} />
          <Avatar icon="W" style={{ backgroundColor: "blue" }} />
          <Avatar icon="W" style={{ backgroundColor: "purple" }} />
        </Avatar.Group> */}
      </PageHeader>
      <br />
      <Row>
        <Col xs={24} sm={24} md={24} lg={7} xl={6} xxl={5}>
          <div className="convoThreadDiv">
            {/* <div className="centerSpaceBetween">
              <div style={{ fontWeight: "600" }}>Threads</div>{" "}
              <Space>
                <div className="search-container">
                <span
                  onClick={toggleSearchField}
                  style={{ display: showSearchField ? "none" : "block" }}
                >
                  <SearchOutlined />{" "}
                </span>
                {showSearchField ? (
                  <Space>
                    <Button
                      type="text"
                      icon={<CloseOutlined />}
                      onClick={closeSearchField}
                    />
                    <div>
                      <Input
                        placeholder="Search..."
                        style={{ width: "100%" }}
                        onChange={filterThread}
                      />
                    
                    </div>
                  </Space>
                ) : (
                  ""
                )}
              </div>
                <MdOutlineAdd
                  size={23}
                  onClick={() => onClickOpenThreadModal()}
                  style={{ cursor: "pointer" }}
                />{" "}
              </Space>
            </div> */}
            <ThreadsWidget />
          </div>
        </Col>
        <Col xs={24} sm={24} md={24} lg={17} xl={18} xxl={19}>
          {Object.keys(selectedThread).length === 0 ? (
            <div className="noChatSelectionDiv">
              <div className="startChatImage">
                <img
                  src={selectImg}
                  alt="chatting"
                  height="100%"
                  width="100%"
                />
              </div>
              Select Thread to Start Conversation on Particular Topic!
            </div>
          ) : (
            <Outlet />
          )}
        </Col>
      </Row>
    </div>
  );
};

export default ConversationPage;

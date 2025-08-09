import React, { useEffect, useState } from "react";
import "../../pages/ConversationPage/Conversation.css";
import { HiOutlineDotsVertical } from "react-icons/hi";
import {
  Button,
  Divider,
  Dropdown,
  Flex,
  Input,
  MenuProps,
  Space,
  Spin,
  Tag,
  message,
} from "antd";
import { chatList } from "../../pages/ConversationPage/ConversationPage";
import { useSelector } from "react-redux";
import DateUtils from "../../utils/DateUtils";
import chatImage from "../../assets/images/chat.png";
import { useAppDispatch } from "../../utils/ReduxUtils";
import {
  setOpenConfirmModal,
  setOpenCreateThreadModal,
  setOpenDeleteModal,
} from "../../redux/slices/ModalSlice";
import {
  setActiveChat,
  setSelectedThread,
} from "../../redux/slices/ConversationSlice";
import { getAllReplies, getAllThreadsById } from "../../redux/actions/ConversationActions";
import { Link, useNavigate, useParams } from "react-router-dom";
import CustomButton from "../shared-components/CustomButton";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline, MdOutlineAdd } from "react-icons/md";
import { setUserAction } from "../../redux/slices/UserSlice";
import ConversationService from "../../services/ConversationService";
import { setLoading } from "../../redux/slices/LoadingSlice";
import { CloseOutlined, SearchOutlined } from "@ant-design/icons";
import { handleSearch } from "../../utils/FilterUtils";
import ConfirmModal from "../ConfirmModal";
import DeleteModal from "../DeleteModal";
import PermissionWrapper from "../../auth/PermissionWrapper";
import noRights from "../../assets/images/noRights.png";
import { getRbacUserById } from "../../redux/actions/UserActions";
interface ThreadsProps {
  onClickFunc?: (arg?: number | null) => void;
}
const ThreadsWidget: React.FC<ThreadsProps> = ({ onClickFunc }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const params = useParams();
  const [filteredData, setFilteredData] = React.useState<{}[]>([]);
  const loading = useSelector((state: any) => state.loading.loading);
  const allThreads = useSelector((state: any) => state.conversation.allThreads);
  console.log(allThreads,"allThreads")

  // const data=[]
  // if(allThreads){
  const data = allThreads?.map((item: any) => ({
      ...item,
     created: item.created + 'Z',
     modified: item.modified + 'Z'
    
    }));
console.log(data,"dataaaa")
// ]
//   }
  const activeChat = useSelector((state: any) => state.conversation.activeChat);
  const selectedThread = useSelector(
    (state: any) => state.conversation.selectedThread
  );
  const decodedToken = useSelector((state: any) => state.user.decodedToken);
  const onSelectChat = (data: any) => {
    dispatch(setActiveChat(data.id));
    dispatch(setSelectedThread(data));
    dispatch(
      getAllReplies({
        name: "conversationDtlByID",
        filters: { requestID: data.id },
      })
    );
    if (onClickFunc) {
      onClickFunc();
    }
  };
  const [showSearchField, setShowSearchField] = useState(false);
  const [DeleteRecord, setDeleteRecord] = React.useState<{}>({});
  const toggleSearchField = () => {
    setShowSearchField(!showSearchField);
  };
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const closeSearchField = () => {
    setShowSearchField(false);
  };
  // const onClickOpenThreadModal =()=>{
  //   dispatch(setOpenCreateThreadModal(true))
  //   dispatch(setUserAction("add"));
  // }

  const clickToOpenEditModal = () => {
    dispatch(setOpenCreateThreadModal(true));
    dispatch(setUserAction("edit"));
  };

  // const clickToDeleteThread = async () => {
  //   dispatch(setLoading(true));
  //   const data = await new ConversationService().deleteConversation(
  //     selectedThread?.id
  //   );
  //   if (data?.status === 200) {
  //     dispatch(setLoading(false));
  //     message.success("Selected Thread Deleted Successfully");
  //     dispatch(setSelectedThread({}));
  //     dispatch(setUserAction(null));
  //     navigate(-1);
  //   } else {
  //     dispatch(setLoading(false));
  //   }
  // };
  const onClickDelete = () => {
    dispatch(setOpenConfirmModal(true));
  };
  const deleteRecord = async () => {
    dispatch(setLoading(true));
    const data = await new ConversationService().deleteConversation(
      selectedThread?.id
    );
    if (data?.status === 200) {
      dispatch(setLoading(false));
      dispatch(setOpenConfirmModal(false));
      dispatch(setOpenDeleteModal(true));
      dispatch(setSelectedThread({}));
      dispatch(setUserAction(null));
      dispatch(
        getAllThreadsById({
          name: "conversationByContractID",
          filters: { contractID: params.id ,azobjectid:rbacUserData?.AzObjectId},
        })
      );
      navigate(-1);
    } else {
      dispatch(setLoading(false));
    }

    // dispatch(setLoading(false));
  };
  const onClickOpenThreadModal = () => {
    dispatch(setOpenCreateThreadModal(true));
    dispatch(setUserAction("add"));
  };

  const items: MenuProps["items"] = [
    {
      label: (
        <PermissionWrapper Scode="mpor_02" rightsName="Edit">
          <Flex align="center" gap={"small"} onClick={clickToOpenEditModal}>
            <FaRegEdit /> <span>Edit</span>
          </Flex>
        </PermissionWrapper>
      ),
      key: "0",
    },
    {
      label: (
        <PermissionWrapper Scode="mpor_02" rightsName="Delete">
          <Flex align="center" gap={"small"} onClick={onClickDelete}>
            <MdDeleteOutline /> <span>Delete</span>
          </Flex>
        </PermissionWrapper>
      ),
      key: "1",
    },
  ];

  useEffect(() => {
    setFilteredData(data);
  }, [allThreads]);

  useEffect(() => {
    console.log("params===", params);
    if (params.threadId) {
      dispatch(setActiveChat(params.threadId));
      dispatch(
        getAllReplies({
          name: "conversationDtlByID",
          filters: { requestID: params.threadId },
        })
      );
    } else {
      dispatch(setActiveChat(params.threadId));
    }
  }, [params]);
  useEffect(() => {
    const rbacUser = {
      name: "findUserByAzID",
      filters: {
        azobjectid: decodedToken?.sub,
      },
    };
    dispatch(getRbacUserById(rbacUser));
  }, [])
  
  const inputData = useSelector((state: any) => state.InputData.InputData);
  return (
    <div>
      <div className="centerSpaceBetween">
        <ConfirmModal
          status="info"
          btnName="Yes"
          title="Are you sure you want to delete record?"
          onClickFun={deleteRecord}
        />
        <DeleteModal status="success" title="Record Deleted Successfully" />
        <div style={{ fontWeight: "600" }}>Threads</div>{" "}
        <Space>
          <div className="search-container">
            <span
              onClick={toggleSearchField}
              style={{
                display: showSearchField ? "none" : "block",
                cursor: "pointer",
              }}
            >
              <SearchOutlined />{" "}
            </span>
            {showSearchField ? (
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
                          onChange={(values: any) =>
                            handleSearch(
                              values,
                              setFilteredData,
                              allThreads,
                              dispatch
                            )
                          }
                        />
                      </div>
                    </Space>
                  ) : (
                    ""
                  )}
                </div>
              </Space>
            ) : (
              ""
            )}
          </div>
          <PermissionWrapper Scode="mpor_02" rightsName="Add">
            <MdOutlineAdd
              size={23}
              onClick={() => onClickOpenThreadModal()}
              style={{ cursor: "pointer" }}
            />
          </PermissionWrapper>
        </Space>
      </div>
      <div className="chatMainDiv alignCenter">
        <Space direction="vertical" size={16} style={{ width: "100%" }}>
          {filteredData?.length > 0 ? (
            filteredData?.map((data: any) => (
              <Spin spinning={loading}>
                <Link
                  to={`/conversation/${params.id}/${data.id}`}
                  key={data.id}
                  className="referrenceLink"
                  onClick={() => onSelectChat(data)}
                >
                  <div
                    className={
                      data.id == activeChat ? "chatCardActive" : "chatCard"
                    }
                    key={data.id}
                  >
                    <Flex justify="space-between">
                      <div
                        className={
                          data.id === activeChat
                            ? "chatTitleActive"
                            : "chatTitle"
                        }
                      >
                        {data.title}
                      </div>
                      <PermissionWrapper Scode="mpor_02" rightsName="View">
                        <Dropdown menu={{ items }}>
                          <HiOutlineDotsVertical />
                        </Dropdown>
                      </PermissionWrapper>
                    </Flex>

                    <Space wrap={true} style={{ marginTop: "0.5rem" }}>
                      {data?.receipentsName
                        ?.split(", ")
                        ?.map((data2: any, i: number) => (
                          <Tag color="orange" className="chatNameTags" key={i}>
                            {data2}
                          </Tag>
                        ))}
                    </Space>
                    <div className="cahtMessageDiv">
                      {data.description
                        ? data.description
                        : "Description not available"}
                    </div>
                    <br />
                    <div className="chatTime">
                      <div>
                      {data?.createdBy}
                      </div>
                    <div>
                    {DateUtils.getDatetime(data.created)}
                    </div>
                     
                    </div>
                    <Divider />
                  </div>
                  {/* <Dropdown menu={{ items }} trigger={["click"]}>
                <HiOutlineDotsVertical
                  onClick={() => dispatch(setSelectedThread(data))}
                  style={{cursor:"pointer"}}
                />
              </Dropdown> */}
                </Link>
              </Spin>
            ))
          ) : (
            <PermissionWrapper
              Scode="mpor_02"
              rightsName="Add"
              permissionMessage={
                <div className="noChatSelectionDiv">
                  <div className="startChatImage">
                    <img
                      src={noRights}
                      alt="send message"
                      height="100%"
                      width="100%"
                    />
                  </div>
                  You Have No Rights to Create Thread!
                </div>
              }
            >
              <div className="emptyChatDiv">
                <div
                  className="startChatImage"
                  onClick={() => onClickOpenThreadModal()}
                >
                  <img
                    src={chatImage}
                    alt="cahtting"
                    height="100%"
                    width="100%"
                  />
                </div>
                Create Threads to Start Conversation.
              </div>
            </PermissionWrapper>
          )}
        </Space>
      </div>
    </div>
  );
};

export default ThreadsWidget;

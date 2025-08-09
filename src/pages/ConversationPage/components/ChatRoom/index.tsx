import { Divider, Flex, Space, Spin, message } from "antd";
import {
  AiOutlineCamera,
  AiOutlinePaperClip,
  AiOutlineSend,
} from "react-icons/ai";
import { CiFaceSmile } from "react-icons/ci";
import { MouseEvent, useEffect, useRef, useState } from "react";
import ConversationService from "../../../../services/ConversationService";
import { useSelector } from "react-redux";
import DateUtils from "../../../../utils/DateUtils";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { getAllReplies } from "../../../../redux/actions/ConversationActions";
import { LoadingOutlined } from "@ant-design/icons";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import selectImg from "../../../../assets/images/selectThread.png";
import sendMessageImg from "../../../../assets/images/sendMessage.png";
import noRights from "../../../../assets/images/noRights.png";
import MessageTimestamp from "../../../../components/MessageTimestamp";
import EmojiPicker, { EmojiStyle, SkinTones } from "emoji-picker-react";
import { getFirstLetters } from "../../../../utils/NameUtils";
import { notAvailable } from "../../../../utils/CommonUtils";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { setOpenSendMessageModal } from "../../../../redux/slices/ModalSlice";
import SendMessageModal from "../SendMessageModal";
import PermissionWrapper from "../../../../auth/PermissionWrapper";
import { useParams } from "react-router-dom";

const ChatRoom = () => {
  const [reply, setReply] = useState<string>("");
  const params=useParams()
  console.log(params.id)
  const [newMessage, setNewMessage] = useState<boolean>(false);
  const [latestMessage, setLatestMessage] = useState<any>({});
  const [showPicker, setShowPicker] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const messageRef = useRef<HTMLInputElement>(null);
  const newMessageRef = useRef<HTMLDivElement>(null);
  const selectedThread = useSelector(
    (state: any) => state.conversation.selectedThread
  );
  console.log(selectedThread.id, "thread");
  const allReplies = useSelector((state: any) => state.conversation.allReplies);
  console.log("aa",allReplies)
  const loading = useSelector((state: any) => state.loading.loading);
  const isLoadingReply = useSelector(
    (state: any) => state.conversation.isLoadingReply
  );
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const data = allReplies?.map((item: any) => ({
    ...item,
   created: item.created + 'Z',
   modified: item.modified + 'Z'
  
  }));
console.log(data,"allReplies")
  // const onClickSendRepy = (value: any) => {
  //   console.log("Reply===", value.target.value);
  //   setReply(value.target.value);
  // };

  // const sendReplyFunc = async () => {
  //   setShowPicker(false);
  //   if (reply === "") {
  //     message.warning("You can't send empty message.");
  //   } else {
  //     const body = {
  //       requestID: selectedThread?.id,
  //       receipentsID: selectedThread?.receipentsID,
  //       reply: reply,
  //       createdBy: rbacUserData?.ID,
  //       modifiedBy: rbacUserData?.ID,
  //     };
  //     dispatch(setLoading(true));
  //     const data = await new ConversationService().sendReply(body);
  //     if (data?.status === 201) {
  //       setNewMessage(true);
  //       dispatch(setLoading(false));
  //       message.success("Message Send!");
  //       dispatch(
  //         getAllReplies({
  //           name: "conversationDtlByID",
  //           filters: { requestID: selectedThread?.id },
  //         })
  //       );
  //       setReply("");
  //     } else {
  //       dispatch(setLoading(false));
  //     }
  //   }
  // };

  const hideNewMessage = () => {
    setNewMessage(false);
  };

  const onClickOpenSendMessage = () => {
    dispatch(setOpenSendMessageModal(true));
  };

  useEffect(() => {
    document.addEventListener("click", hideNewMessage);
    return () => {
      document.removeEventListener("click", hideNewMessage);
    };
  }, []);

  //   console.debug("test==", allReplies[allReplies.length - 1])

  useEffect(() => {
    if (data?.length > 0 && newMessage) {
      setNewMessage(newMessageRef.current?.textContent === `new message`);
    }
  }, [allReplies, newMessage]);

  useEffect(() => {
    if (messageRef && messageRef.current) {
      const { scrollHeight, clientHeight } = messageRef.current;
      messageRef.current.scrollTo({
        left: 0,
        top: scrollHeight - clientHeight,
        behavior: "smooth",
      });
    }
    if (allReplies) {
      setLatestMessage(data[data?.length - 1]);
    
    }
  
  }, [allReplies]);
// useEffect(() => {
//   dispatch(
//     getAllReplies({
//       name: "conversationDtlByID",
//       filters: { requestID: selectedThread?.id },
//     })
//   );
// }, [selectedThread.id])

  return (
    <div className="chattingScreen">
      <SendMessageModal />
      {/* {Object.keys(selectedThread)?.length === 0 ? (
        <div className="noChatSelectionDiv">
          <div className="startChatImage">
            <img src={selectImg} alt="chatting" height="100%" width="100%" />
          </div>
          Select Thread to Start Conversation on Particular Topic!
        </div>
      ) : ( */}
      <>
        <Spin spinning={isLoadingReply}>
          <div className="centerSpaceBetween chatTitle">
            <span style={{ fontWeight: "600", paddingLeft: "10px" }}>
              {notAvailable(selectedThread?.title)}
            </span>
          </div>
          <div className="conversionDiv" ref={messageRef}>
            {data.length > 0 ? (
              data?.map((data: any) => (
                <>
                  {newMessage && latestMessage?.id === data?.id ? (
                    <div ref={newMessageRef} className="">
                      <Divider>new message</Divider>
                    </div>
                  ) : null}
                  {data?.createdBy === rbacUserData?.FullName ? (
                    <div className="myReplyDiv" key={data?.id}>
                      <div className="myReplyTime">
                        <Flex>
                          {data?.created
                            ? DateUtils.getTime(data?.created)
                            : "N/A"}{" "}
                          - &nbsp;
                          {data?.created ? (
                            <MessageTimestamp timeStamp={data?.created} />
                          ) : (
                            "N/A"
                          )}
                        </Flex>
                      </div>
                      <div className="myReplyCard">
                        <div
                          className="replyInnerDiv"
                          dangerouslySetInnerHTML={{ __html: data?.reply }}
                        />
                      </div>
                      {/* <div className="myReplyTime">
                          {data?.created ? (
                            <MessageTimestamp timeStamp={data?.created} />
                          ) : (
                            "N/A"
                          )}
                        </div> */}
                    </div>
                  ) : (
                    <div className="otherReplyDiv" key={data?.id}>
                      <div className="otherRecipentsAvatar">
                        {getFirstLetters(data?.createdBy)}
                      </div>
                      <div className="otherReplyInnerContentDiv">
                        <div className="myReplyTime">
                          <Flex>
                            <div>
                              <b>{notAvailable(data?.createdBy)}</b>
                            </div>
                            &nbsp; - &nbsp;
                            {data?.created
                              ? DateUtils.getTime(data?.created)
                              : "N/A"}{" "}
                            - &nbsp;
                            {data?.created ? (
                              <MessageTimestamp timeStamp={data?.created} />
                            ) : (
                              "N/A"
                            )}
                          </Flex>
                        </div>
                        <div className="otherReplyCard">
                          <div
                            className="replyInnerDiv"
                            dangerouslySetInnerHTML={{ __html: data?.reply }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ))
            ) : (
              <PermissionWrapper
                Scode="mpor_02"
                rightsName="Add"
                permissionMessage={
                  <div className="noChatSelectionDiv">
                    <div
                      className="startChatImage"
                    >
                      <img
                        src={noRights}
                        alt="send message"
                        height="100%"
                        width="100%"
                      />
                    </div>
                    You Have No Rights to Start Conversion!
                  </div>
                }
              >
                <div className="noChatSelectionDiv">
                  <div
                    className="startChatImage"
                    onClick={onClickOpenSendMessage}
                  >
                    <img
                      src={sendMessageImg}
                      alt="send message"
                      height="100%"
                      width="100%"
                    />
                  </div>
                  Start Sending Message Against This Topic.
                </div>
              </PermissionWrapper>
            )}

            {/* <div>
                <Flex align="center" gap="middle">
                  <Avatar icon={"A"} size="large" />
                  <div>
                    <div className="myReplyTime">12:34pm</div>
                    <Card className="otherReplyCard">Raza</Card>
                  </div>
                </Flex>
              </div> */}
          </div>
        </Spin>

        <PermissionWrapper Scode="mpor_02" rightsName="Add">
          <div className="alignCenter messageTypeInputDiv">
            <CustomButton
              btnName="Add Notes"
              customStyle={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
              onClickFunc={onClickOpenSendMessage}
            />
          </div>
        </PermissionWrapper>

        {/* <div className="alignCenter messageTypeInputDiv">
            <Input.TextArea
              placeholder="Write something..."
              bordered={false}
              onChange={onClickSendRepy}
              value={reply}
              onPressEnter={() => sendReplyFunc()}
              autoSize={{ minRows: 5, maxRows: 10 }}
              onClick={() => setShowPicker(false)}
            />
            <Space>
              <AiOutlinePaperClip size={20} />
              <AiOutlineCamera size={20} />
              <CiFaceSmile
                size={20}
                onClick={() => setShowPicker((val) => !val)}
                className="replySendBtn"
              />
              {isLoadingReply || loading ? (
                <Spin indicator={<LoadingOutlined spin />} />
              ) : (
                <AiOutlineSend
                  size={15}
                  className="replySendBtn"
                  onClick={() => sendReplyFunc()}
                />
              )}
            </Space>
            {showPicker && (
              <div
                className=""
                style={{
                  position: "absolute",
                  right: "2rem",
                  bottom: "2.5rem",
                }}
              >
                <EmojiPicker
                  onEmojiClick={(emojiObject: { unified: string }) => {
                    setReply((prevMsg) => prevMsg + emojiObject.unified);
                    console.debug("emojiii===", emojiObject);
                  }}
                />
              </div>
            )}
          </div> */}
      </>
      {/* )} */}
    </div>
  );
};

export default ChatRoom;

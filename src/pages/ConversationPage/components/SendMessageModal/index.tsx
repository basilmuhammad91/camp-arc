import { Button, Col, Flex, Modal, Row, Space, Spin, message } from "antd";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  setOpenCreateThreadModal,
  setOpenSendMessageModal,
} from "../../../../redux/slices/ModalSlice";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { notAvailable } from "../../../../utils/CommonUtils";
import Image from "@ckeditor/ckeditor5-image/src/image";
// import { Editor } from "@tinymce/tinymce-react";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { AiOutlineSend } from "react-icons/ai";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import ConversationService from "../../../../services/ConversationService";
import { getAllReplies } from "../../../../redux/actions/ConversationActions";
import LoadingWidget from "../../../../components/shared-components/LoadingWidget";
// import tinymce from "tinymce";
// import Editor from "../TinyEditor";
import ReactQuill, { Quill } from "react-quill";
import "react-quill/dist/quill.snow.css";
// import htmlToDraft from 'html-to-draftjs';

const SendMessageModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const [chatMessage, setChatMessage] = useState<string>("");
  // const [disabled, setDisabled] = useState<boolean>(true);
  const openSendMessageModal = useSelector(
    (state: any) => state.modal.openSendMessageModal
  );
  const isLoading = useSelector((state: any) => state.user.isLoading);
  const loading = useSelector((state: any) => state.loading.loading);
  const selectedThread = useSelector(
    (state: any) => state.conversation.selectedThread
  );
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const onChange = (e: any) => {
    console.log(e.target.getContent());
  };
  const editorRef = useRef<any>();

  const sendReplyFunc = async (reply: string) => {
    if (reply === "") {
      message.warning("You can't send empty message.");
    } else {
      const body = {
        requestID: selectedThread?.id,
        receipentsID: selectedThread?.receipentsID,
        reply: reply,
        createdBy: rbacUserData?.ID,
        modifiedBy: rbacUserData?.ID,
      };
      dispatch(setLoading(true));
      const data = await new ConversationService().sendReply(body);
      if (data?.status === 201) {
        // setNewMessage(true);
        dispatch(setLoading(false));
        message.success("Message Send!");
        dispatch(setOpenSendMessageModal(false));
        dispatch(
          getAllReplies({
            name: "conversationDtlByID",
            filters: { requestID: selectedThread?.id },
          })
        );
        setChatMessage("");
      } else {
        dispatch(setLoading(false));
      }
    }
  };

  const handleSendClick = () => {
    // Get the content of the TinyMCE editor and save it to the state
    // if (editorRef.current !== undefined) {
    //   const content: any = editorRef.current.getContent();
      sendReplyFunc(chatMessage);
      // Now you can use editorContent for further processing or sending it to the server
      console.log("Editor Content:", chatMessage);
    // }
  };

  const handleChange = (content: string) => {
    console.log("chat===", content);
    setChatMessage(content);
  };

  return (
    <>
      <Modal
        centered
        open={openSendMessageModal}
        width={1000}
        onCancel={() => dispatch(setOpenSendMessageModal(false))}
        closeIcon={true}
        maskClosable={false}
        style={{ padding: "20px" }}
        title={`Send Notes to "${notAvailable(selectedThread?.title)}"`}
      >
        <div>
          <Row>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <Spin spinning={isLoading}>
                <div className="sendMessageModalDiv">
                  <ReactQuill
                    theme="snow"
                    value={chatMessage}
                    onChange={handleChange}
                    style={{ height: "70%" }}
                    modules={{
                      toolbar: [
                        [{ header: 1 }, { header: 2 }],
                        // [{ font: ["Montserrat", "Segoe UI"] }],
                        [{ size: ["small", false, "large", "huge"] }],
                        ["bold", "italic", "underline", "strike", "blockquote"],
                        [{ color: [] }, { background: [] }],
                        [{ script: "sub" }, { script: "super" }],
                        [
                          { list: "ordered" },
                          { list: "bullet" },
                          { indent: "-1" },
                          { indent: "+1" },
                        ],
                        // ['imageResize'],
                        ["link", "image", "video"],
                        [{ align: ["center", "justify", "right", "left"] }],
                        ["clean"],
                      ],
                    }}
                  />
                  <div style={{position:"absolute", bottom:"0", width:"100%"}}>
                    <Flex justify="end">
                      <CustomButton
                        btnName={loading ? "Sending..." : "Send"}
                        icon={<AiOutlineSend />}
                        onClickFunc={handleSendClick}
                        loading={loading}
                        // disabled={disabled}
                      />
                    </Flex>
                  </div>
                </div>
              </Spin>
            </Col>
          </Row>
        </div>
      </Modal>
    </>
  );
};

export default SendMessageModal;

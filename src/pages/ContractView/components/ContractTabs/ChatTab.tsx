import React, { useEffect } from "react"
import "../../ContractView.css";
import ThreadsWidget from "../../../../components/ThreadsWidget";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import { MdOutlineAdd } from "react-icons/md";
import { Col, Space } from "antd";
import { setOpenCreateThreadModal } from "../../../../redux/slices/ModalSlice";
import { setUserAction } from "../../../../redux/slices/UserSlice";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import CreateThreadModal from "../../../ConversationPage/components/CreateThreadModal";
import { getAllThreadsById } from "../../../../redux/actions/ConversationActions";
import { getRbacUserById } from "../../../../redux/actions/UserActions";
import { useSelector } from "react-redux";

const ChatTab = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const params = useParams();
  const onClickMoveToConvo =(link:string)=>{
    navigate(link);
  }
  const onClickOpenThreadModal =()=>{
    dispatch(setOpenCreateThreadModal(true))
    dispatch(setUserAction("add"));
  }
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

    dispatch(
      getAllThreadsById({
        name: "conversationByContractID",
        filters: { contractID: params.id ,azobjectid:rbacUserData?.AzObjectId},
      })
    );
    // dispatch(getAllThreadsById({name:"conversationByContractID", filters:{"contractID":params.id}}));
}, [params])
  return (
    <div >
       <CreateThreadModal/>
       {/* <div className="centerSpaceBetween">
      
              <div style={{ fontWeight: "600" }}>Threads</div>{" "}
              <Space>
                <SearchOutlined />{" "}
                <MdOutlineAdd
                  size={23}
                  onClick={() => onClickOpenThreadModal()}
                  style={{ cursor: "pointer" }}
                />{" "}
              </Space>
            </div> */}
            <div className="convoThreadDiv">
      <ThreadsWidget onClickFunc={()=>onClickMoveToConvo} />
      </div>
      {/* <Col xs={24} sm={24} md={24} lg={16} xl={16} xxl={16}>
          <Outlet />
        </Col> */}
    </div>
  );
};

export default ChatTab;

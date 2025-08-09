import { Col, Modal, Row, Spin } from "antd";
import React, { useCallback, useEffect } from "react";
import "./CreateThreadModal.css";
import threadModalImage from "../../../../assets/images/threadModalImage.png";
import ThreadForm from "../ThreadForm";
import { useDispatch, useSelector } from "react-redux";
import { setOpenCreateThreadModal } from "../../../../redux/slices/ModalSlice";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { getRbacUsers } from "../../../../redux/actions/UserActions";
import { useForm } from "antd/es/form/Form";
// import { ModalProps } from "../../../../types/ModalPropsInterface";

const CreateThreadModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const openCreateThreadModal = useSelector(
    (state: any) => state.modal.openCreateThreadModal
  );
  const isLoading = useSelector((state: any) => state.user.isLoading);

  const dispatchRbacUserList = useCallback(() => {
    dispatch(getRbacUsers({name: "RBACUsersList", filters:{}}));
  }, [dispatch]);

  useEffect(() => {
    if (openCreateThreadModal) {
      dispatchRbacUserList();
    }
  }, [openCreateThreadModal]);

  

  return (
    <>
      <Modal
        centered
        open={openCreateThreadModal}
        width={900}
        onCancel={() => dispatch(setOpenCreateThreadModal(false))}
        closeIcon={true}
        maskClosable={false}
        className="contractModal"
      >
        <div className="contractModalInnerDiv">
          <Row>
            <Col
              xs={24}
              sm={24}
              md={8}
              lg={8}
              xl={8}
              xxl={8}
              className="modalFormImageCol"
            >
              <div className="modalFormImageDiv">
                <img
                  src={threadModalImage}
                  alt="Img"
                  height="100%"
                  width="100%"
                />
              </div>
            </Col>
            <Col xs={24} sm={24} md={16} lg={16} xl={16} xxl={16}>
              <Spin spinning={isLoading}>
                <div className="stepFormMainDiv">
                  <ThreadForm />
                </div>
              </Spin>
            </Col>
          </Row>
        </div>
      </Modal>
    </>
  );
};

export default CreateThreadModal;

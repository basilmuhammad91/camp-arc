import { Flex, Modal, Result } from "antd";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "../shared-components/CustomButton";
import { ResultStatusType } from "antd/es/result";
import { setOpenDeleteModal, setOpenSuccessModal } from "../../redux/slices/ModalSlice";

interface statusModalProps {
  status: ResultStatusType;
  title?: string;
  subTitle?: string;
  onClickFun?: () => void
  btnName?:string;
}

const DeleteModal: React.FC<statusModalProps> = ({
  status,
  title,
  subTitle,
  btnName,
  onClickFun
}) => {
  const dispatch = useDispatch();
  const openSuccessModal = useSelector(
    (state: any) => state.modal.openDeleteModal
  );
  const onClickCloseModal = () => {
    dispatch(setOpenDeleteModal(false));
    if(onClickFun){
        onClickFun();
    }
  };
  return (
    <>
      <Modal
        centered
        open={openSuccessModal}
        width={500}
        closeIcon={false}
        className=""
        maskClosable={false}
      >
        <Result
          status={status}
          title={title}
          subTitle={subTitle}
          extra={[
            <div className="alignCenter" >
               
                <CustomButton btnName={btnName ? btnName : "Ok"} onClickFunc={onClickCloseModal} />
             
             
            </div>,
          ]}
        />
      </Modal>
    </>
  );
};

export default DeleteModal;

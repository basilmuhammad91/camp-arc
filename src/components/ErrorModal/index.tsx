import { Modal, Result } from "antd";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "../shared-components/CustomButton";
import { ResultStatusType } from "antd/es/result";
import { setOpenErrorModal } from "../../redux/slices/ModalSlice";

interface statusModalProps {
  status: ResultStatusType;
  title?: string;
  subTitle?: string;
  onClickFun?: () => void
  btnName?:string;
  openState: boolean;
}

const ErrorModal: React.FC<statusModalProps> = ({
  status,
  title,
  subTitle,
  btnName,
  onClickFun,
  openState
}) => {
  // const dispatch = useDispatch();
  const onClickCloseModal = () => {
    // dispatch(setOpenErrorModal(false));
    if(onClickFun){
        onClickFun();
    }
  };
  return (
    <>
      <Modal
        centered
        open={openState}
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
            <div className="alignCenter">
              <CustomButton btnName={btnName ? btnName : "Ok"} onClickFunc={onClickCloseModal} />
            </div>,
          ]}
        />
      </Modal>
    </>
  );
};

export default ErrorModal;

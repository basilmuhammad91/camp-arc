import { Flex, Modal, Result, Spin } from "antd";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "../shared-components/CustomButton";
import { ResultStatusType } from "antd/es/result";
import { setOpenConfirmModal } from "../../redux/slices/ModalSlice";
import { setLoading } from "../../redux/slices/LoadingSlice";
// import { setOpenSuccessModal } from "../../redux/slices/ModalSlice";

interface statusModalProps {
  status: ResultStatusType;
  title?: string;
  subTitle?: string;
  onClickFun?: () => void;
  btnName?: string;
  btnName2?: string;
}

const ConfirmModal: React.FC<statusModalProps> = ({
  status,
  title,
  subTitle,
  btnName,
  btnName2,
  onClickFun,
}) => {
  const dispatch = useDispatch();
  const openConfirmModal = useSelector(
    (state: any) => state.modal.openConfirmModal
  );
  const loading = useSelector((state: any) => state.loading.loading);
  const onClickOkModal = () => {
    // dispatch(setOpenConfirmModal(false));
    if (onClickFun) {
      onClickFun();
    }
  };

  const onClickCloseModal = () => {
    dispatch(setOpenConfirmModal(false));
  };

  return (
    <>
      <Modal
        centered
        open={openConfirmModal}
        width={500}
        closeIcon={false}
        className=""
        maskClosable={false}
      >
        <Spin spinning={loading}>
          <Result
            status={status}
            title={title}
            subTitle={subTitle}
            extra={[
              <Flex gap="small" align="center" justify="center">
                <CustomButton
                  outlineBtn={true}
                  btnName={btnName2 ? btnName2 : "Cancel"}
                  onClickFunc={onClickCloseModal}
                />
                <CustomButton
                  btnName={btnName ? btnName : "Ok"}
                  onClickFunc={onClickOkModal}
                />
              </Flex>,
            ]}
          />
        </Spin>
      </Modal>
    </>
  );
};

export default ConfirmModal;

import { Col, Modal, Row, Steps } from "antd";
import React, { useState } from "react";
import VendorForm1 from "../VendorForms/VendorForm1";
import VendorForm2 from "../VendorForms/VendorForm2";
import modalFormImage from "../../../../assets/images/modalFormImage.png";
import { useDispatch, useSelector } from "react-redux";
import { setOpenModal } from "../../../../redux/slices/ModalSlice";
// import { setVendorFormInfo } from "../../../../redux/slices/VenodrSlice";

const steps = [
  {
    title: "Contract Info",
  },
  // {
  //   title: "More Details",
  // },
  {
    title: "Review",
  },
];

const CreateVendorModal: React.FC = () => {
  const dispatch = useDispatch();
  const openModal = useSelector((state: any) => state.modal.openModal);
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent(current + 1);
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const items = steps.map((item) => ({ key: item.title, title: item.title }));
  return (
    <>
      <Modal
        centered
        open={openModal}
        width={1200}
        onCancel={() => {
          // dispatch(setVendorFormInfo(null));
          dispatch(setOpenModal(false));
        }}
        closeIcon={true}
        className="contractModal"
        maskClosable={false}
        destroyOnClose={true}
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
                  src={modalFormImage}
                  alt="Img"
                  height="100%"
                  width="100%"
                />
              </div>
            </Col>
            <Col xs={24} sm={24} md={16} lg={16} xl={16} xxl={16}>
              <div className="stepFormMainDiv">
                <Steps
                  labelPlacement="vertical"
                  current={current}
                  items={items}
                  style={{ marginTop: "2rem" }}
                />
                <div>
                  {current === 0 ? (
                    <>
                      <VendorForm1
                        onNextFunc={next}
                        currentState={current}
                        steps={steps}
                      />
                    </>
                  ) : (
                    <>
                      <VendorForm2
                        onPrevFunc={prev}
                        currentState={current}
                        steps={steps}
                      />
                    </>
                  )}
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Modal>
    </>
  );
};

export default CreateVendorModal;

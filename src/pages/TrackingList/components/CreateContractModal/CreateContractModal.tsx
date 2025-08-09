import { Card, Col, Modal, Row } from "antd";
import React, { useCallback, useEffect } from "react";
import "./CreateContractModal.css";
import ContractForm3 from "../ContractForms/ContractForm3";
import modalFormImage from "../../../../assets/images/modalFormImage2.png";
import { useDispatch, useSelector } from "react-redux";
import { setOpenModal } from "../../../../redux/slices/ModalSlice";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { getMasterList } from "../../../../redux/actions/MasterActions";
import { getAllVendors } from "../../../../redux/actions/VendorActions";
import { getContractTypeList } from "../../../../redux/actions/ContractActions";
import { getAllMarkets } from "../../../../redux/actions/MarketActions";
import { getAllRegions } from "../../../../redux/actions/RegionActions";
import { useForm } from "antd/es/form/Form";

const CreateContractModal: React.FC = () => {
  const dispatch = useDispatch();
  const dispatchAction = useAppDispatch();
  const openModal = useSelector((state: any) => state.modal.openModal);
  console.log();
  const dispatchMasterList = useCallback(() => {
    const vendor = { name: "vendorDrp", filters: {} };
    const contractType = { name: "contractTypeDrp", filters: {} };
    // Expensive computation here
    dispatchAction(getMasterList({ name: "entityMasterDrp", filters: {} }));
    dispatchAction(getAllVendors(vendor));
    dispatchAction(getAllMarkets());
    dispatchAction(getAllRegions());
    dispatchAction(getContractTypeList(contractType));
  }, [dispatchAction]);

  useEffect(() => {
    if (openModal) {
      dispatchMasterList();
    }
  }, [openModal, dispatchMasterList]);

  return (
    <>
      <Modal
        centered
        open={openModal}
        width={1200}
        onCancel={() => dispatch(setOpenModal(false))}
        closeIcon={true}
        className="contractModal"
        maskClosable={false}
      >
        <div className="contractModalInnerDiv">
          <Row>
            <Col
              xs={24}
              sm={24}
              md={6}
              lg={6}
              xl={6}
              xxl={6}
              className="modalFormImageCol"
            >
              <div className="modalFormImageDiv">
                <div
                  style={{
                    height: "70vh",
                    width: "90%",
                    backgroundColor: "#f0f0f0",
                    padding: "10px",
                    borderRadius: "8px",
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"center"
                  }}
                >
                  <div style={{height:"30rem", width:"90%"}}>
                    <img
                      src={modalFormImage}
                      alt="Img"
                      height="100%"
                      width="100%"
                    />
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={24} sm={24} md={18} lg={18} xl={18} xxl={18}>
              <div className="stepFormMainDiv">
                <ContractForm3 />
              </div>
            </Col>
          </Row>
        </div>
      </Modal>
    </>
  );
};

export default CreateContractModal;

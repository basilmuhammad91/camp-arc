import React from "react";
import { Descriptions, DescriptionsProps, Modal } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setOpenModal } from "../../../../redux/slices/ModalSlice";
import DateUtils from "../../../../utils/DateUtils";

const ViewVendorDetailModal: React.FC= () => {
  const dispatch = useDispatch();
  const openModal = useSelector((state: any) => state.modal.openModal);
  const vendorCOIRecord = useSelector((state: any) => state.vendor.vendorCOIRecord);
  console.log(vendorCOIRecord,"vendorCOIRecord")
  const items: DescriptionsProps["items"] = [
    {
      key: "1",
      label: "Created",
      children: vendorCOIRecord?.created ? DateUtils.getDatetime(vendorCOIRecord?.created) : "Not Available",
      span: 3,
    },
    {
      key: "2",
      label: "Automobile Liability Date",
      children: vendorCOIRecord?.automobileLiability ? DateUtils.getDate(vendorCOIRecord?.automobileLiability) : "Not Available",
      span: 3,
    },
    {
      key: "3",
      label: "Excess Liability Date",
      children: vendorCOIRecord?.excessLiability ? DateUtils.getDate(vendorCOIRecord?.excessLiability) : "Not Available",
      span: 3,
    },
    {
      key: "4",
      label: "GC Architect",
      children: vendorCOIRecord?.gcArchitect === true ? "Yes" : vendorCOIRecord?.gcArchitect === false ? "No" : "Not Available",
      span: 3,
    },
    {
      key: "5",
      label: "On File",
      children: vendorCOIRecord?.onFile === true ? "Yes" : vendorCOIRecord?.onFile === false ? "No" : "Not Available",
      span: 3,
    },
    {
      key: "6",
      label: "Additional Insured",
      children: vendorCOIRecord?.additionalInsured === true ? "Yes" : vendorCOIRecord?.additionalInsured === false ? "No" : "Not Available",
      span: 3,
    },
    {
      key: "7",
      label: "Required Coverage",
      children: vendorCOIRecord?.requiredCoverage === true ? "Yes" : vendorCOIRecord?.requiredCoverage === false ? "No" : "Not Available",
      span: 3,
    },
    {
      key: "8",
      label: "Pollution Date",
      children: vendorCOIRecord?.pollution ? DateUtils.getDate(vendorCOIRecord?.pollution) : "Not Available",
      span: 3,
    },
    {
      key: "9",
      label: "Professional Liability Date",
      children: vendorCOIRecord?.professionalLiability ? DateUtils.getDate(vendorCOIRecord?.professionalLiability) : "Not Available",
      span: 3,
    },
    {
      key: "10",
      label: "Workers Comp Date",
      children: vendorCOIRecord?.workersComp ? DateUtils.getDate(vendorCOIRecord?.workersComp) : "Not Available",
      span: 3,
    },
    {
      key: "11",
      label: "Project Completion Date",
      children: vendorCOIRecord?.projectCompletionDate ? DateUtils.getDate(vendorCOIRecord?.projectCompletionDate) : "Not Available",
      span: 3,
    },
   
    {
      key: "12",
      label: "General Liability Date ",
      children: vendorCOIRecord?.generalLiability ? DateUtils.getDate(vendorCOIRecord?.generalLiability) : "Not Available",
      span: 3,
    },
    
  ];
  return (
    <>
      <Modal
        centered
        open={openModal}
        width={900}
        onCancel={() => dispatch(setOpenModal(false))}
        closeIcon={true}
        // className="contractModal"
        maskClosable={false}
        title="More Detail About COI"
      >
        <div className="vendorModalInnerDiv">
          <Descriptions
            size="small"
            items={items}
            bordered
            labelStyle={{ width: "", fontWeight: "600" }}
          />
        </div>
      </Modal>
    </>
  );
};

export default ViewVendorDetailModal;

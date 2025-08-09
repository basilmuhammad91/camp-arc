import React, { useEffect } from "react";
import { Col, Divider, Flex, Form, Input, Modal, Row, Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "../../../../components/shared-components/CustomButton";
import ReactInputMask from "react-input-mask";
import VendorService from "../../../../services/VendorService";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import { setOpenEditVendorModal } from "../../../../redux/slices/ModalSlice";
import { useParams } from "react-router-dom";
import { getVendorDetail } from "../../../../redux/actions/VendorActions";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import SelectFieldWidget from "../../../../components/shared-components/SelectFieldWidget";
import {
  activeInactiveOption,
  yesNoOption,
} from "../../../../utils/CommonUtils";
import { editVendorDetailRules } from "../../../../utils/ValidationUtils";

const EditVendorDetailModal = () => {
  const dispatch = useDispatch();
  const dispatchAction = useAppDispatch();
  const params = useParams();
  const openEditVendorModal = useSelector(
    (state: any) => state.modal.openEditVendorModal
  );
  const [form] = Form.useForm();
  const loading = useSelector((state: any) => state.loading.loading);
  const vendorDetail = useSelector((state: any) => state.vendor.vendorDetail);

  const updateDetails = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new VendorService().updateVendorDetail(
      body,
      vendorDetail?.id
    );
    if (data?.status === 200) {
      dispatch(setLoading(false));
      dispatch(setOpenEditVendorModal(false));
      dispatchAction(getVendorDetail(params.id as string));
    } else {
      dispatch(setLoading(false));
    }
    console.debug("Record update====", data);
  };
  const onClickUpdateVendor = async (values: any) => {
    console.debug("values vendor ===", values);
    values["id"] = vendorDetail?.id;
    updateDetails(values);
  };

  React.useEffect(() => {
    form.setFieldsValue({
      name: vendorDetail?.name,
      city: vendorDetail?.city,
      state: vendorDetail?.state,
      zipCode: vendorDetail?.zipCode,
      contactPerson: vendorDetail?.contactPerson,
      contactNo: vendorDetail?.contactNo,
      streetAddress: vendorDetail?.streetAddress,
      isActive: vendorDetail?.isActive,
      w9onFile: vendorDetail?.w9onFile,
      projectLeadEmail: vendorDetail?.projectLeadEmail,
      contactPersonEmail: vendorDetail?.contactPersonEmail,
      legalName: vendorDetail?.legalName,
      projectLead: vendorDetail?.projectLead,
    });
  }, [vendorDetail]);

  //   useEffect(() => {}, [params]);

  return (
    <>
      <Modal
        centered
        open={openEditVendorModal}
        width={900}
        onCancel={() => dispatch(setOpenEditVendorModal(false))}
        closeIcon={true}
        maskClosable={false}
        title="Edit Detail"
        
      >
        <div className="vendorModalInnerDiv">
          <Form
            layout="vertical"
            name="contract-type-edit-form"
            onFinish={onClickUpdateVendor}
            form={form}
          >
            <>
              {/* <Divider /> */}
              <div>
                <b>
                  <u>{vendorDetail?.name} Details:</u>
                </b>
              </div>
              <br />
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="name"
                    label="Name"
                    placeholder="Enter vendor name"
                    validationRules={editVendorDetailRules.name}
                  />
                </Col>
                {/* <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="legalName"
                    label="Legal Name"
                    placeholder="Enter vendor legal name"
                    validationRules={editVendorDetailRules.legalName}
                  />
                </Col> */}
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <SelectFieldWidget
                    name="isActive"
                    arrayOfObject={activeInactiveOption}
                    label="Status"
                    placeholder="Select status"
                    validationRules={editVendorDetailRules.isActive}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="city"
                    label="City"
                    placeholder="Enter city"
                    validationRules={editVendorDetailRules.city}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="streetAddress"
                    label="Street Address"
                    placeholder="Enter street address"
                    maxLength={100}
                    validationRules={editVendorDetailRules.streetAddress}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="state"
                    label="State"
                    placeholder="Enter state"
                    validationRules={editVendorDetailRules.state}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="zipCode"
                    label="Zip Code"
                    placeholder="Enter zip code"
                    validationRules={editVendorDetailRules.zipCode}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <SelectFieldWidget
                    name="w9onFile"
                    label="W9onFile"
                    placeholder="Select file status"
                    arrayOfObject={yesNoOption}
                    validationRules={editVendorDetailRules.w9onFile}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <Form.Item
                    name="fax"
                    label={<div style={{ fontWeight: "600" }}>Fax #</div>}
                    // rules={editVendorDetailRules.fax}
                  >
                    <ReactInputMask
                      id="phone"
                      mask={"(999) 999-9999"}
                      placeholder={"(999) 999-9999"}
                      className="customPhoneInput"
                    />
                  </Form.Item>
                </Col>
              </Row>
            </>
            <>
              <Divider />
              <div>
                <b>
                  <u>Contact Person Details:</u>
                </b>
              </div>
              <br />
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="contactPerson"
                    label="Name"
                    placeholder="Enter Name"
                    // validationRules={editVendorDetailRules.contactPerson}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="contactPersonEmail"
                    label="Email"
                    placeholder="Enter email"
                    // validationRules={editVendorDetailRules.contactPersonEmail}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <Form.Item
                    name="contactNo"
                    label={<div style={{ fontWeight: "600" }}>Contact #</div>}
                    // rules={editVendorDetailRules.contactNo}
                  >
                    <ReactInputMask
                      id="phone"
                      mask={"(999) 999-9999"}
                      placeholder={"(999) 999-9999"}
                      className="customPhoneInput"
                    />
                  </Form.Item>
                </Col>
              </Row>
            </>
            <>
              <Divider />
              <div>
                <b>
                  <u>Project Lead Details:</u>
                </b>
              </div>
              <br />
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="projectLead"
                    label="Name"
                    placeholder="Enter Name"
                    // validationRules={editVendorDetailRules.projectLead}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                  <InputFieldWidget
                    name="projectLeadEmail"
                    label="Email"
                    placeholder="Enter email"
                    // validationRules={editVendorDetailRules.projectLeadEmail}
                  />
                </Col>
              </Row>
            </>
            <Flex justify="flex-end">
              <CustomButton
                loading={loading}
                btnType="submit"
                btnName="Update"
              />
            </Flex>
          </Form>
        </div>
      </Modal>
    </>
  );
};

export default EditVendorDetailModal;

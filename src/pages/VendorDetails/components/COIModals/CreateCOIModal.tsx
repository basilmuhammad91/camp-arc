import React, { useEffect } from "react";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { Col, Divider, Flex, Form, Modal, Row } from "antd";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import SelectFieldWidget from "../../../../components/shared-components/SelectFieldWidget";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { useParams } from "react-router-dom";
import DateFieldWidget from "../../../../components/shared-components/DateFieldWidget";
import { useSelector } from "react-redux";
import { setOpenCreateCOIModal } from "../../../../redux/slices/ModalSlice";
import {
  createVendorCOI,
  getVendorDetail,
} from "../../../../redux/actions/VendorActions";
import { yesNoOption } from "../../../../utils/CommonUtils";
import { createUpdateCOIRules } from "../../../../utils/ValidationUtils";
import DateUtils from "../../../../utils/DateUtils";

const CreateCOIModal = () => {
  const dispatchAction = useAppDispatch();
  const openCreateCOIModal = useSelector(
    (state: any) => state.modal.openCreateCOIModal
  );
  const isSuccess = useSelector(
    (state: any) => state.vendor.isSuccessCreateCOI
  );
  const isLoading = useSelector((state: any) => state.vendor.isLoading);
  const params = useParams();
  const [form] = Form.useForm();
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const onClickCreateCOI = (values: any) => {
    values["vendorID"] = Number(params?.id);
    values["createdBy"] = rbacUserData?.ID;
    values["modifiedBy"] = rbacUserData?.ID;
    console.debug("COI====", values);
    dispatchAction(createVendorCOI(values));
    form.resetFields();
  };
  
  useEffect(() => {
    if (isSuccess === true) {
      dispatchAction(getVendorDetail(params.id as string));
    }
  }, [isSuccess]);



  return (
    <>
      <Modal
        centered
        open={openCreateCOIModal}
        width={900}
        onCancel={() => {
          form.resetFields();
          dispatchAction(setOpenCreateCOIModal(false))}}
        closeIcon={true}
        maskClosable={false}
        title="Add COI Information"
      >
        <Divider />
        <div className="vendorModalInnerDiv">
          <Form
            layout="vertical"
            name="coi-add-form"
            onFinish={onClickCreateCOI}
            form={form}
          >
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <SelectFieldWidget
                  arrayOfObject={yesNoOption}
                  label="On File"
                  name="onFile"
                  placeholder="Select status"
                  validationRules={createUpdateCOIRules.onFile}
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <SelectFieldWidget
                  arrayOfObject={yesNoOption}
                  label="Required Coverage"
                  name="requiredCoverage"
                  placeholder="Select status"
                  validationRules={createUpdateCOIRules.requiredCoverage}
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <SelectFieldWidget
                  arrayOfObject={yesNoOption}
                  label="Additional Insured"
                  name="additionalInsured"
                  placeholder="Select status"
                  validationRules={createUpdateCOIRules.additionalInsured}
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <SelectFieldWidget
                  arrayOfObject={yesNoOption}
                  label="GC Architect"
                  name="gcArchitect"
                  placeholder="Select status"
                  validationRules={createUpdateCOIRules.gcArchitect}
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <DateFieldWidget
                  name="automobileLiability"
                  label="Automobile Liability Date"
                  validationRules={createUpdateCOIRules.automobileLiability}
                  
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <DateFieldWidget
                  name="pollution"
                  label="Pollution Date"
                  validationRules={createUpdateCOIRules.pollution}
                 
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <DateFieldWidget
                  name="excessLiability"
                  label="Excess Liability Date"
                  validationRules={createUpdateCOIRules.excessLiability}
                  
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <DateFieldWidget
                  name="generalLiability"
                  label="General Liability Date"
                  validationRules={createUpdateCOIRules.generalLiability}
                  
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <DateFieldWidget
                  name="professionalLiability"
                  label="Professional Liability Date"
                  validationRules={createUpdateCOIRules.professionalLiability}
                 
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <DateFieldWidget
                  name="projectCompletionDate"
                  label="Project Completion Date"
                  validationRules={createUpdateCOIRules.projectCompletionDate}
                 
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
                <DateFieldWidget
                  name="workersComp"
                  label="Workers Comp Date"
                  validationRules={createUpdateCOIRules.workersComp}
                
                />
              </Col>
            </Row>

            <Flex justify="flex-end">
              <CustomButton
                loading={isLoading}
                btnType="submit"
                btnName="Submit"
              />
            </Flex>
          </Form>
        </div>
      </Modal>
    </>
  );
};

export default CreateCOIModal;

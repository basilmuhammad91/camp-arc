import React from "react";
import { Col, Divider, Flex, Form, Modal, Row } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "../../../../components/shared-components/CustomButton";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { setOpenEditCOIModal } from "../../../../redux/slices/ModalSlice";
import DateUtils from "../../../../utils/DateUtils";
import { useParams } from "react-router-dom";
import SelectFieldWidget from "../../../../components/shared-components/SelectFieldWidget";
import VendorService from "../../../../services/VendorService";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import { getVendorDetail } from "../../../../redux/actions/VendorActions";
import DateFieldWidget from "../../../../components/shared-components/DateFieldWidget";
import dayjs from "dayjs";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { yesNoOption } from "../../../../utils/CommonUtils";
import { createUpdateCOIRules } from "../../../../utils/ValidationUtils";

const EditCOIModal: React.FC = () => {
  const dispatch = useDispatch();
  const dispatchAction = useAppDispatch();
  const openEditCOIModal = useSelector(
    (state: any) => state.modal.openEditCOIModal
  );
  const params = useParams();
  const [form] = Form.useForm();
  const loading = useSelector((state: any) => state.loading.loading);
  const vendorCOIRecord = useSelector(
    (state: any) => state.vendor.vendorCOIRecord
  );
console.log(vendorCOIRecord,"vendorCOIRecord")
  // -------Update Call----
  const updateDetails = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new VendorService().updateVendorCOI(
      body,
      vendorCOIRecord?.id
    );
    if (data?.status === 200) {
      dispatch(setLoading(false));
      dispatch(setOpenEditCOIModal(false));
      dispatchAction(getVendorDetail(params.id as string));
    } else {
      dispatch(setLoading(false));
    }
  };
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
 
  // -----Update Func-----
  const onClickUpdateCOI = async (values: any) => {
    console.log(rbacUserData,"rbacUserDataaaaaaa")
    values["vendorID"] = vendorCOIRecord?.vendorID;
    // values["createdBy"] = rbacUserData?.ID;
    values["modifiedBy"] = rbacUserData?.ID;

    console.log("values vendor ===", values);
    updateDetails(values);
  };

  React.useEffect(() => {
    form.setFieldsValue({
      additionalInsured: vendorCOIRecord?.additionalInsured,
      automobileLiability: vendorCOIRecord?.automobileLiability
        ? dayjs(vendorCOIRecord?.automobileLiability)
        : null,
      excessLiability: vendorCOIRecord?.excessLiability
        ? dayjs(vendorCOIRecord?.excessLiability)
        : null,
      gcArchitect: vendorCOIRecord?.gcArchitect,
      generalLiability: vendorCOIRecord?.generalLiability
        ? dayjs(vendorCOIRecord?.generalLiability)
        : null,
      onFile: vendorCOIRecord?.onFile,
      pollution: vendorCOIRecord?.pollution
        ? dayjs(vendorCOIRecord?.pollution)
        : null,
      professionalLiability: vendorCOIRecord?.professionalLiability
        ? dayjs(vendorCOIRecord?.professionalLiability)
        : null,
      projectCompletionDate: vendorCOIRecord?.projectCompletionDate
        ? dayjs(vendorCOIRecord?.projectCompletionDate)
        : null,
      workersComp: vendorCOIRecord?.workersComp
        ? dayjs(vendorCOIRecord?.workersComp)
        : null,
      requiredCoverage: vendorCOIRecord?.requiredCoverage,
    });
  }, [vendorCOIRecord]);

  //   useEffect(() => {}, [params]);

  return (
    <>
      <Modal
        centered
        open={openEditCOIModal}
        width={900}
        onCancel={() => dispatch(setOpenEditCOIModal(false))}
        closeIcon={true}
        maskClosable={false}
        title="Edit COI Information"
      >
        <Divider />
        <div className="vendorModalInnerDiv">
          <Form
            layout="vertical"
            name="coi-edit-form"
            onFinish={onClickUpdateCOI}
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

export default EditCOIModal;

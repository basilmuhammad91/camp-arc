import React, { useEffect, useState } from "react";
import { Button, Col, Form, Input, Row, Select, Spin } from "antd";
import FormContentWidget from "../../../../components/FormContentWidget";
import { useSelector } from "react-redux";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import {
  setOpenModal,
  setOpenSuccessModal,
} from "../../../../redux/slices/ModalSlice";
import SuccessModal from "../../../../components/SuccessModal";
import ContractService from "../../../../services/ContractService";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import { getContractTrackingList } from "../../../../redux/actions/ContractActions";
import { addContractFormRules } from "../../../../utils/ValidationUtils";
import InputNumberFieldWidget from "../../../../components/shared-components/InputNumberFieldWidget";
import { getContractTypeGraphCount, getDashboardCount, getDashboardTracking, getDashboardVendors, getMarketGraphCount, getRegionGraphCount } from "../../../../redux/actions/DashboardAction";
import { setFilterChipValue } from "../../../../redux/slices/FilterSlice";
import GetHelpService from "../../../../services/GetHelpService";
import { setfieldsByContractType } from "../../../../redux/slices/ContractSlice";

// interface Stepper {
//   title: string;
// }
// interface ContractFormProps {
//   onNextFunc?: () => void;
//   currentState: number;
//   steps: Stepper[];
//   onPrevFunc?: () => void;
// }
interface FormValue {
  id: number;
  contractId: number;
  contractTypeFieldId: string;
  value: string;
}

const ContractForm3 = () => {
  const { Option } = Select;
  const [form] = Form.useForm();
  const dispatchApp = useAppDispatch();
  const [activeContractType, setActiveContractType] = useState<{}[]>([]);
  const [activeVendorData, setActiveVendorData] = useState<{}[]>([]);
  const [formValues, setFormValues] = useState<FormValue[]>([]);
  const masterListData = useSelector(
    (state: any) => state.master.masterListData
  );

  const loadingContractCreate = useSelector((state: any) => state.loading.loading);
  const isLoading = useSelector((state: any) => state.master.isLoading);
  const isLoadingVendor = useSelector((state: any) => state.vendor.isLoading);
  const isLoadingContract = useSelector(
    (state: any) => state.contract.isLoading
  );
  const vendorsData = useSelector((state: any) => state.vendor.vendorsData);
  const contractTypeData = useSelector(
    (state: any) => state.contract.contractTypeData
  );
  console.log(contractTypeData, "contractTypeData")
  const openModal = useSelector((state: any) => state.modal.openModal);
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const allRegionList = useSelector((state: any) => state.region.allRegionList);
  const isLoadingRegion = useSelector((state: any) => state.region.isLoading);
  const allMarketList = useSelector((state: any) => state.market.allMarketList);
  const isLoadingMarket = useSelector((state: any) => state.market.isLoading);

  const onChangeEntity = (value: any, option: any) => {
    form.setFieldsValue({ entityName: option.props.dataObject.entityName });
  };

  const contractRequestForm = async (values: any) => {
    const transformedObject = {
      id: 0,
      entityID: values.entityID,
      vendorID: values.vendorID,
      contractTypeID: values.contractTypeID,
      contractAmount: values.contractAmount,
      statusID: 2,
      createdBy: rbacUserData?.ID,
      modifiedBy: rbacUserData?.ID,
      contractFields_Details: formValues,
    };
    
    console.log("Transformed Contract Form ===", transformedObject);
    dispatchApp(setLoading(true));
    values["id"] = 0
    // values["entityID"] = values.entityID;
    // values["statusID"] = 2;
    // values["createdBy"] = rbacUserData?.ID;
    // values["modifiedBy"] = rbacUserData?.ID;
    // values["contractFields_Details"] = formValues;
    // delete values.entityName;
    // console.log("Contract Form===", values);
    
    const data = await new ContractService().createContract(transformedObject);
    if (data?.status === 201) {
      dispatchApp(setLoading(false));
      form.resetFields();
      dispatchApp(setfieldsByContractType([]))
      setFormValues([])
      dispatchApp(setOpenSuccessModal(true));
      dispatchApp(setOpenModal(false));
      dispatchApp(setFilterChipValue("All"));
      dispatchApp(getContractTrackingList({ name: "contractList", filters: {} }));
      dispatchApp(
        getDashboardCount({ name: "dashboardContractCount", filters: {} })
      );
      dispatchApp(getDashboardTracking({ name: "dashboardTracking", filters: {} }));
    } else {
      dispatchApp(setLoading(false));
    }
  };
  // console.log(openModal,"openModal")

  useEffect(() => {
    const newContractTypeData = contractTypeData?.filter((item: any) => item.isActive === true);
    const newVendorsData = vendorsData?.filter((item: any) => item.isActive === true);
    setActiveContractType(newContractTypeData);
    setActiveVendorData(newVendorsData);
  }, [contractTypeData, vendorsData])

  useEffect(() => {
    if (openModal)
      form.resetFields();
    dispatchApp(setfieldsByContractType([]))
  }, [openModal])

  const handleContractTypeChange = async (value: string) => {
    console.log('Selected Contract Type ID:', value);
    const data = await new GetHelpService().getHelpData(
      "fieldsByContractType",
      { "contractTypeId": value }
    );
    console.log(data?.data?.value, "data")
    if (data?.status === 200) {
      dispatchApp(setfieldsByContractType(data?.data?.value))
      console.log("areesha")
    }
    else {
      console.error("Error fetching data:");
    }
  }
  const fieldsByContractType = useSelector((state: any) => state.contract.fieldsByContractType);
  console.log(fieldsByContractType, "fieldsByContractType")
  useEffect(() => {
    dispatchApp(setfieldsByContractType([]))
    setFormValues([])
  }, [])


  const handleInputChange = (contractTypeFieldId: string, value: string) => {
    setFormValues((prevValues: FormValue[]) => {
      const updatedValues = [...prevValues];
      const existingFieldIndex = updatedValues.findIndex((item) => item?.contractTypeFieldId === contractTypeFieldId);

      if (existingFieldIndex !== -1) {
        console.log("areeshaaa");
        updatedValues[existingFieldIndex] = { ...updatedValues[existingFieldIndex], value };
      } else {
        console.log("iqraaa");
        updatedValues.push({ id: 0, contractId: 0, contractTypeFieldId, value });
      }

      return updatedValues;
    });
  };


  return (
    <div className="contractFormContentDiv" style={{ marginTop: "1.5rem" }}>
      <SuccessModal
        status="success"
        title="Thank you for requesting the Contract. Your request will be assigned to the Contract Preparer. 
        We will reach out if any questions!"
      />
      <FormContentWidget
        heading="Contract Request Form"
        paragraph="Fill out this form to request a new contract. Provide details on the type of contract, parties, terms, and any other relevant information."
      />
      <br />
      <Spin tip="Loading..." spinning={isLoading}>
        <Form
          form={form}
          layout="vertical"
          name="contract-request-form"
          onFinish={contractRequestForm}
        >
          <div style={{ padding: "10px" }}>
            <Row gutter={[10, 0]}>
              <Col xs={24} sm={12} md={12} lg={12} xl={12}>
                <Form.Item
                  name="entityID"
                  label={<div style={{ fontWeight: "600" }}>Entity</div>}
                  rules={addContractFormRules.entityID}
                >
                  <Select
                    style={{ width: "100%" }}
                    showSearch
                    optionFilterProp="children"
                    placeholder={"Select Entity"}
                    onChange={onChangeEntity}
                  >
                    {masterListData &&
                      masterListData?.map((item: any) => (
                        <Option
                          value={item.id}
                          key={item.id}
                          dataObject={item}
                        >
                          {item.entityID}
                        </Option>
                      ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={12} lg={12} xl={12}>
                <div className="disabledField">
                  <InputFieldWidget
                    name="entityName"
                    placeholder="Enter Entity Name"
                    label="Name"
                    validationRules={addContractFormRules.entityName}
                    disabled={true}
                  />
                </div>
              </Col>
              <Col xs={24} sm={12} md={12} lg={12} xl={12}>
                <Form.Item
                  name="vendorID"
                  label={
                    <div style={{ fontWeight: "600" }}>Vendor/Contractor</div>
                  }
                  rules={addContractFormRules.vendorID}
                >
                  <Select
                    style={{ width: "100%" }}
                    showSearch
                    optionFilterProp="children"
                    placeholder={"Select Vendor"}
                    allowClear
                    loading={isLoadingVendor}
                  >
                    {vendorsData &&
                      vendorsData?.map((item: any) => (
                        <Option value={item.id} key={item.id}>
                          {item.name}
                        </Option>
                      ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={12} lg={12} xl={12}>
              <InputNumberFieldWidget
                  prefix={"$"}
                  name="contractAmount"
                  placeholder="Enter Amount"
                  label="Contract Amount"
                  validationRules={addContractFormRules.contractAmount}
                />
                
              </Col>

             
              {/* <Col xs={24} sm={12} md={12} lg={12} xl={12}>
                <Form.Item
                  name="regionID"
                  label={
                    <div style={{ fontWeight: "600" }}>Region</div>
                  }
                  rules={addContractFormRules.regionID}
                >
                  <Select
                    style={{ width: "100%" }}
                    showSearch
                    optionFilterProp="children"
                    placeholder={"Select Region"}
                    allowClear
                    loading={isLoadingRegion}
                  >
                    {allRegionList &&
                      allRegionList?.map((item: any) => (
                        <Option value={item.id} key={item.id}>
                          {item.title}
                        </Option>
                      ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={12} lg={12} xl={12}>
                <Form.Item
                  name="marketID"
                  label={
                    <div style={{ fontWeight: "600" }}>Market</div>
                  }
                  rules={addContractFormRules.marketID}
                >
                  <Select
                    style={{ width: "100%" }}
                    showSearch
                    optionFilterProp="children"
                    placeholder={"Select Market"}
                    allowClear
                    loading={isLoadingMarket}
                  >
                    {allMarketList &&
                      allMarketList?.map((item: any) => (
                        <Option value={item.id} key={item.id}>
                          {item.title}
                        </Option>
                      ))}
                  </Select>
                </Form.Item>
              </Col> */}
              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <Form.Item
                  name="contractTypeID"
                  label={<div style={{ fontWeight: "600" }}>Contract Type</div>}
                  rules={addContractFormRules.contractTypeID}
                >
                  <Select
                    style={{ width: "100%" }}
                    showSearch
                    optionFilterProp="children"
                    placeholder={"Select Contract Type"}

                    loading={isLoadingContract}
                    onChange={handleContractTypeChange}
                  >
                    {contractTypeData &&
                      contractTypeData?.map((item: any) => (
                        <Option value={item.id} key={item.id}>
                          {item.title ? item.title : `Not Available ${item.id}`}
                        </Option>
                      ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col  xs={24} sm={24} md={24} lg={24} xl={24}>
              {fieldsByContractType?.length>0?<Form.Item label="Additional Fields" style={{ fontWeight: "600" ,marginBottom:'-30px'}}></Form.Item>:''}
              </Col>
              {fieldsByContractType?.map((item: any) => (
                <Col xs={24} sm={24} md={24} lg={8} xl={8} key={item.id}>
                  <Form.Item

                    name={item.id}
                    label={<div style={{ fontWeight: "600" }}>{item?.fieldName}</div>}
                    rules={[{ required: true, message: 'Enter field name' }]}
                  >
                    <Input onChange={(e) => handleInputChange(item?.id, e.target.value)} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>

              ))}
             
            </Row>

            <div style={{ marginTop: "", paddingBottom: "0.5rem" }}>
              <Button
                htmlType="submit"
                className="customBtn"
              // loading={loadingContractCreate}
              >
                Submit
              </Button>
            </div>
          </div>
        </Form>
      </Spin>
    </div>
  );
};

export default ContractForm3;

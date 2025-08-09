import { Col, Form, Input, Row, Select } from "antd";
import React, { useEffect } from "react";
import FormContentWidget from "../../../../components/FormContentWidget";
import CustomButton from "../../../../components/shared-components/CustomButton";
import TextArea from "antd/es/input/TextArea";
import { useDispatch, useSelector } from "react-redux";
import { setVendorFormInfo } from "../../../../redux/slices/VenodrSlice";
import ReactInputMask from "react-input-mask";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { createVendorFormRules } from "../../../../utils/ValidationUtils";
import SelectFieldWidget from "../../../../components/shared-components/SelectFieldWidget";
import { activeInactiveOption, yesNoOption } from "../../../../utils/CommonUtils";

interface Stepper {
  title: string;
}
interface ContractFormProps {
  onNextFunc: () => void;
  currentState: number;
  steps: Stepper[];
}

const VendorForm1: React.FC<ContractFormProps> = ({
  onNextFunc,
  currentState,
  steps,
}) => {
  const dispatch = useDispatch();
  // const [status, setStatus] = useState<boolean>(true)
  const [form] = Form.useForm();
  const vendorFormInfo = useSelector(
    (state: any) => state.vendor.vendorFormInfo
  );
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const { Option } = Select;

  const moveNext = () => {
    if (onNextFunc) {
      onNextFunc();
    }
  };
  const statesArray = [
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID",
    "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS",
    "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK",
    "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
  ];
  const submitVendorForm1 = (values: any) => {
    console.log("vendorForm1===", values);
    values["modifiedBy"] = rbacUserData?.ID;
    values["createdBy"] = rbacUserData?.ID;
    dispatch(setVendorFormInfo(values));
    moveNext();
  };

  // const onChangeSwitch = (checked: boolean) => {
  //   console.log(`switch to ${checked}`);
  //   setStatus(checked);
  // };

  useEffect(() => {
    form.setFieldsValue({
      name: vendorFormInfo?.name,
      city: vendorFormInfo?.city,
      state: vendorFormInfo?.state,
      zipCode: vendorFormInfo?.zipCode,
      contactPerson: vendorFormInfo?.contactPerson,
      contactNo: vendorFormInfo?.contactNo,
      streetAddress: vendorFormInfo?.streetAddress,
      isActive: vendorFormInfo?.isActive,
      w9onFile: vendorFormInfo?.w9onFile,
    });
    // setStatus(vendorFormInfo?.isActive);
  }, [vendorFormInfo]);
  useEffect(() => {
    form.resetFields()
  }, [])

  return (
    <div className="formContentDiv" style={{ marginTop: "1.5rem" }}>
      <div style={{ padding: "10px" }}>
        <FormContentWidget
          heading="New Vendor Form"
          paragraph="Welcome! Let's begin the vendor registration process by providing essential details."
        />
        <br />
        <Form
          layout="vertical"
          name="vendor-create-form-1"
          onFinish={submitVendorForm1}
          form={form}
          scrollToFirstError={true}
        >
          <Row gutter={[10, 0]}>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <InputFieldWidget
                name="name"
                label="Name"
                placeholder="Enter vendor name"
                validationRules={createVendorFormRules.name}
              />
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <InputFieldWidget
                name="city"
                label="City"
                placeholder="Enter city"
                validationRules={createVendorFormRules.city}
              />
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <Form.Item
                name="state"
                label={<div style={{ fontWeight: "600" }}>State</div>}
                rules={createVendorFormRules.state}
              >
                <Select
                  style={{ width: "100%" }}
                  showSearch
                  placeholder={"Select State"}
                >
                  {statesArray?.map(state => (
                    <Option key={state} value={state}>
                      {state}
                    </Option>
                  ))}
                  {/* <Option value="MA">MA</Option>
                  <Option value="CA">CA</Option>
                  <Option value="LA">LA</Option> */}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <InputFieldWidget
                name="zipCode"
                label="Zip Code"
                placeholder="Enter zip code"
                validationRules={createVendorFormRules.zipCode}
                maxLength={6}
              />
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              {/* <Form.Item
                name="contactPerson"
                label={<div style={{ fontWeight: "600" }}>Contact Person</div>}
                rules={createVendorFormRules.contactPerson}
              >
                <Select
                  style={{ width: "100%" }}
                  showSearch
                  placeholder={"Select Person"}
                >
                  <Option value="Xyz">Xyz</Option>
                  <Option value="Abc">Abc</Option>
                  <Option value="Qwe">Qwe</Option>
                </Select>
              </Form.Item> */}
              <InputFieldWidget
                name="contactPerson"
                label="Contact Person"
                placeholder="Enter contact person"
                validationRules={createVendorFormRules.contactPerson}
              />
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <Form.Item
                name="contactNo"
                label={<div style={{ fontWeight: "600" }}>Contact #</div>}
                rules={createVendorFormRules.contactNo}
              >
                <ReactInputMask
                  id="phone"
                  mask={"(999) 999-9999"}
                  placeholder={"(999) 999-9999"}
                  className="customPhoneInput"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              {/* <Form.Item
                name="isActive"
                label={<div style={{ fontWeight: "600" }}>Status:</div>}
                rules={createVendorFormRules.isActive}
              >
                <Switch
                  checkedChildren={"Active"}
                  unCheckedChildren={"Inactive"}
                  onChange={onChangeSwitch}
                  checked={status}
                />
                <Select placeholder="Select Status">
                  <Option value={true}>Active</Option>
                  <Option value={false}>Inactive</Option>
                </Select>
              </Form.Item> */}
              <SelectFieldWidget
                arrayOfObject={activeInactiveOption}
                label="Status"
                name="isActive"
                placeholder="Select status"
                validationRules={createVendorFormRules.isActive}
              />
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <SelectFieldWidget
                arrayOfObject={yesNoOption}
                label="W9onFile"
                name="w9onFile"
                placeholder="Select W9onFile status"
                validationRules={createVendorFormRules.w9onFile}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              {/* <Form.Item
                name="streetAddress"
                label={<div style={{ fontWeight: "600" }}>Street Address</div>}
                rules={createVendorFormRules.streetAddress}
              >
                <TextArea placeholder="Enter Address" />
              </Form.Item> */}
              <InputFieldWidget
                textAreaField={true}
                label="Street Address"
                name="streetAddress"
                validationRules={createVendorFormRules.streetAddress}
                placeholder="Enter address"
                maxLength={100}
                customStyle={{ resize: "none" }}
                showTextAreaCount={true}
              />
            </Col>
          </Row>
          <div style={{ marginTop: "", paddingBottom: "0.5rem" }}>
            {currentState < steps.length - 1 && (
              <div className="formNextBtn">
                <CustomButton btnType="submit" btnName="Next Step" />
              </div>
            )}
          </div>
        </Form>
      </div>
    </div>
  );
};

export default VendorForm1;

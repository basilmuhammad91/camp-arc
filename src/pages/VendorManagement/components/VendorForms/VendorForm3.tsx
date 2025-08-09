import { Button, Col, Form, FormProps, Input, Row, Select, Space } from "antd";
import React from "react";
import FormContentWidget from "../../../../components/FormContentWidget";
import CustomButton from "../../../../components/shared-components/CustomButton";
import TextArea from "antd/es/input/TextArea";
import { useDispatch } from "react-redux";
import { setOpenModal } from "../../../../redux/slices/ModalSlice";

interface Stepper {
  title: string;
}
interface ContractFormProps {
  onNextFunc?: () => void;
  currentState: number;
  steps: Stepper[];
  onPrevFunc?: () => void;
}

const VendorForm3: React.FC<ContractFormProps> = ({
  currentState,
  steps,
  onPrevFunc,
}) => {
  const dispatch = useDispatch();
  const { Option } = Select;
  const moveBack = () => {
    if (onPrevFunc) {
      onPrevFunc();
    }
  };
  const submitVendorForm3 = (values: any) => {
    console.log("vendorForm3====", values);
    dispatch(setOpenModal(false));
  };
  return (
    <div className="formContentDiv" style={{ marginTop: "1.5rem" }}>
      <div style={{ padding: "10px" }}>
        <FormContentWidget
          heading="New Vendor Form"
          paragraph="Please provide the vendor's full legal name, contact information, tax ID, payment terms, and any other necessary details."
        />
        <br />
        <Form
          layout="vertical"
          name="vendor-create-form-3"
          onFinish={submitVendorForm3}
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <Form.Item
                name="vendor_name"
                label={<div style={{ fontWeight: "600" }}>Vendor Name</div>}
              >
                <Input placeholder="Vendor Name" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <Form.Item
                name="city"
                label={<div style={{ fontWeight: "600" }}>City</div>}
              >
                <Input placeholder="City" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <Form.Item
                name="state"
                label={<div style={{ fontWeight: "600" }}>State</div>}
              >
                <Select
                  style={{ width: "100%" }}
                  showSearch
                  placeholder={"Select State"}
                >
                  <Option value="MA">MA</Option>
                  <Option value="CA">CA</Option>
                  <Option value="LA">LA</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <Form.Item
                name="zip_code"
                label={<div style={{ fontWeight: "600" }}>Zip Code</div>}
              >
                <Input placeholder="Zip Code" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <Form.Item
                name="contact_person"
                label={<div style={{ fontWeight: "600" }}>Contact Person</div>}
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
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <Form.Item
                name="contact_num"
                label={<div style={{ fontWeight: "600" }}>Contact #</div>}
              >
                <Input placeholder="Enter Number" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <Form.Item
                name="street_address"
                label={<div style={{ fontWeight: "600" }}>Street Address</div>}
              >
                <TextArea placeholder="Enter Address" />
              </Form.Item>
            </Col>
          </Row>
          <div style={{ marginTop: "", paddingBottom: "0.5rem" }}>
            <Space size="middle">
              {currentState === steps.length - 1 && (
                <div className="formNextBtn">
                  <CustomButton btnType="submit" btnName="Submit" />
                </div>
              )}
              {currentState > 0 && (
                <CustomButton
                  btnType="submit"
                  btnName="Go Back"
                  onClickFunc={moveBack}
                  outlineBtn={true}
                />
              )}
            </Space>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default VendorForm3;

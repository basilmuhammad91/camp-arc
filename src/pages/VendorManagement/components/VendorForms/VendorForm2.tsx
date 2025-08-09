import {
  Col,
  Divider,
  Row,
  Space,
} from "antd";
import React from "react";
import FormContentWidget from "../../../../components/FormContentWidget";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { useDispatch, useSelector } from "react-redux";
import {
  setOpenModal,
  setOpenSuccessModal,
} from "../../../../redux/slices/ModalSlice";
import { setVendorFormInfo } from "../../../../redux/slices/VenodrSlice";
import VendorService from "../../../../services/VendorService";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import { setFilterChipValue } from "../../../../redux/slices/FilterSlice";

interface Stepper {
  title: string;
}
interface ContractFormProps {
  onNextFunc?: () => void;
  currentState: number;
  steps: Stepper[];
  onPrevFunc?: () => void;
}

const VendorForm2: React.FC<ContractFormProps> = ({
  currentState,
  steps,
  onPrevFunc,
}) => {
  const dispatch = useDispatch();
  const vendorFormInfo = useSelector(
    (state: any) => state.vendor.vendorFormInfo
  );
  const loading = useSelector(
    (state: any) => state.loading.loading
  );
  const moveBack = () => {
    if (onPrevFunc) {
      onPrevFunc();
    }
  };

  const creatingNewVendor = async (body: any) => {
    const data = await new VendorService().createVendor(body);
    // console.log("vendor===", data);
    if (data?.status === 201) {
      dispatch(setVendorFormInfo(null));
      dispatch(setOpenSuccessModal(true));
      dispatch(setOpenModal(false));
      dispatch(setFilterChipValue("All"));
    
      moveBack();
      dispatch(setLoading(false));
    } else {
      dispatch(setLoading(false));
    }
  };
  const onClickSubmitForm = () => {
    dispatch(setLoading(true));
    creatingNewVendor(vendorFormInfo);
  };

  return (
    <div className="formContentDiv" style={{ marginTop: "1.5rem" }}>
      <div style={{ padding: "10px" }}>
        <FormContentWidget
          heading="New Vendor Form"
          paragraph="Please provide the vendor's full legal name, contact information, tax ID, payment terms, and any other necessary details."
        />
        <br />
        {/* <Row>
          {arrayOfObjects?.map((data) => (
            <Col xs={24} sm={24} md={12} lg={12} xl={12} key={data.id}>
              {Object.keys(data).map((key, i) => (
                <div key={i}>
                  {i === 1 && (
                    <>
                      <b>{key}: </b>
                      <span>{data[key]}</span>
                    </>
                  )}
                </div>
              ))}
            </Col>
          ))}
        </Row> */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Space>
              <b>Vendor Name:</b>
              <span>{vendorFormInfo?.name}</span>
            </Space>
          </Col>
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Space>
              <b>City:</b>
              <span>{vendorFormInfo?.city}</span>
            </Space>
          </Col>
          <Divider />
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Space>
              <b>State:</b>
              <span>{vendorFormInfo?.state}</span>
            </Space>
          </Col>
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Space>
              <b>Zip Code:</b>
              <span>{vendorFormInfo?.zipCode}</span>
            </Space>
          </Col>
          <Divider />
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Space>
              <b>Contact Person:</b>
              <span>{vendorFormInfo?.contactPerson}</span>
            </Space>
          </Col>
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Space>
              <b>Contact No:</b>
              <span>{vendorFormInfo?.contactNo}</span>
            </Space>
          </Col>
          <Divider />
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Space>
              <b>Status:</b>
              <span>{vendorFormInfo?.isActive ? "Active" : "Inactive"}</span>
            </Space>
          </Col>
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Space>
              <b>W9onFile:</b>
              <span>{vendorFormInfo?.w9onFile ? "Yes" : "No"}</span>
            </Space>
          </Col>
          <Divider />
          <Col xs={24} sm={24} md={24} lg={24} xl={24}>
            <Space>
              <b>Street Address:</b>
              {/* <span style={{ wordWrap: "break-word" }}>{vendorFormInfo?.streetAddress}</span> */}
              <span>
                    {vendorFormInfo?.streetAddress.match(/.{1,60}/g).map((line: any, index: any) => (
                      <React.Fragment key={index}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </span>
            </Space>
          </Col>
        </Row>
        <br />
        <div style={{ marginTop: "", paddingBottom: "0.5rem" }}>
          <Space size="middle">
            {currentState === steps.length - 1 && (
              <div className="formNextBtn">
                <CustomButton
                  btnType="submit"
                  btnName="Submit"
                  onClickFunc={onClickSubmitForm}
                  loading={loading}
                />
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
      </div>
    </div>
  );
};

export default VendorForm2;

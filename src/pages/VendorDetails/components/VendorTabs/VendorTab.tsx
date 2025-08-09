import { Card, Col, Descriptions, DescriptionsProps, Flex, Row, Space, Spin } from "antd";
import React from "react";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { TbDots } from "react-icons/tb";
import { useSelector } from "react-redux";
import { getFirstLetters } from "../../../../utils/NameUtils";
import { notAvailable } from "../../../../utils/CommonUtils";

const VendorTab = () => {
  const vendorDetail = useSelector((state: any) => state.vendor.vendorDetail);
  console.log(vendorDetail,"vendorDetail")
  const isLoading = useSelector((state: any) => state.vendor.isLoading);
  const items: DescriptionsProps["items"] = [
    {
      key: "1",
      label: "City",
      children: vendorDetail?.city,
      span: 3,
    },
    {
      key: "2",
      label: "State",
      children: vendorDetail?.state,
      span: 3,
    },
    {
      key: "3",
      label: "Zip Code",
      children: vendorDetail?.zipCode,
      span: 3,
    },
    {
      key: "4",
      label: "W9onFile",
      children: vendorDetail?.w9onFile ? "Yes" : "No",
      span: 3,
    },
    {
      key: "5",
      label: "Fax No#",
      children: vendorDetail?.fax ? vendorDetail?.fax : "Not Available",
      span: 3,
    },
  ];

  const items2: DescriptionsProps["items"] = [
    // {
    //   key: "1",
    //   label: "Department",
    //   children: "Sales Marketing",
    //   span: 3,
    // },
    {
      key: "1",
      label: "Email",
      children: notAvailable(vendorDetail?.projectLeadEmail),
      span: 3,
    },
    {
      key: "2",
      label: "Phone",
      children: notAvailable(vendorDetail?.contactNo),
      span: 3,
    },
  ];

  return (
    <div>

      {/* <Spin tip="Loading..." spinning={isLoading}> */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={24} md={14} lg={14} xl={14} xxl={14}>
          <Space direction="vertical" size="middle" style={{ width: "100%" }}>
            <div className="componentSubHeading">Address</div>
            {/* <Card className="pageText street-overflow" style={{ backgroundColor: "#F5F7FA"}} >
              <div>
                <b>Street Address</b>
              </div>
              <div>{vendorDetail?.streetAddress}</div>
            </Card> */}
            <Card className="street-overflow" style={{ backgroundColor: "#F5F7FA" }} >
              <div style={{fontWeight:'600'}}>
                Street Address
              </div>
              {/* <div>
                {vendorDetail?.streetAddress.length > 0 ? (
                  <>
                    {vendorDetail?.streetAddress.match(/.{1,80}/g).map((line: any, index: any) => (
                      <React.Fragment key={index}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </>
                ) : (
                  vendorDetail?.streetAddress
                )}
              </div>
            </Card> */}
            <div style={{ wordWrap: "break-word" }}>{vendorDetail?.streetAddress}</div>
          </Card>
        </Space>
        <br />
        <br />
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <div className="componentSubHeading">Other Details</div>
          <Card style={{ backgroundColor: "#F5F7FA" }}>
            <Descriptions
              size="small"
              items={items}
              bordered
              labelStyle={{ width: "", fontWeight: "600" }}
            />
          </Card>
        </Space>
      </Col>
      <Col xs={24} sm={24} md={10} lg={10} xl={10} xxl={10}>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <div className="componentSubHeading">Contact Person</div>
          <Card style={{ backgroundColor: "#F5F7FA" }}>
            <Space size="large">
              <div className="contactPersonImgDiv alignCenter">{getFirstLetters(vendorDetail?.contactPerson)}</div>
              <div className="vendorBasicInfo">
                <div className="componentSubHeading">{vendorDetail?.contactPerson}</div>
                <div>
                  {/* <Space className="pageText">
                    <div>
                      {notAvailable(vendorDetail?.projectLead)}
                    </div>
                  </Space> */}
                </div>
              </div>
            </Space>
            <br />
            <br />
            <Descriptions
              size="small"
              items={items2}
              bordered
              labelStyle={{ width: "", fontWeight: "600" }}
            />
            {/* <br />
            <br />
            <Flex justify="flex-end" gap="middle">
              <CustomButton icon={<TbDots />} size="small" outlineBtn={true} />
              <CustomButton btnName="Send Email" size="small" outlineBtn={true} />
            </Flex> */}
          </Card>
        </Space>
      </Col>
    </Row>
      {/* </Spin> */ }
    </div >
  );
};

export default VendorTab;

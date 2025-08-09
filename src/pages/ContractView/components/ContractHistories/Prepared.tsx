import { FaRegEdit, FaRegSave } from "react-icons/fa";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { Col, Descriptions, Flex, InputNumber, Row, Select, Spin } from "antd";
import { useEffect, useState } from "react";
import { getContractTypeList } from "../../../../redux/actions/ContractActions";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { dateFormat, notAvailable } from "../../../../utils/CommonUtils";
import dayjs from "dayjs";
import DateUtils from "../../../../utils/DateUtils";

const Prepared = () => {
    const dispatch = useAppDispatch();
    const singleContractRecord = useSelector(
      (state: any) => state.contract.singleContractRecord
    );
    const isLoading = useSelector((state: any) => state.contract.isLoading);
    const contractTypeData = useSelector(
      (state: any) => state.contract.contractTypeData
    );
    const requestObject = singleContractRecord?.contractHistories[1];
    console.log(requestObject,"requestObject")
    const [newObject, setNewObject] = useState<{ [key: string]: any }>({
        "Vendor Name": requestObject?.vendor?.name,
        "Entity Id": requestObject?.entityMaster?.entityID,
        "Entity Name": requestObject?.entityMaster?.entityName,
        "Contract Type": requestObject?.contractType?.title,
        "Contract Amount":  requestObject?.contractAmount,
        "Expiry Date": requestObject?.expiringDate
        // Status: requestObject?.status?.title,
      });
    const [isEditable, setIsEditable] = useState<boolean>(false);
    const [contract, setContract] = useState<any>(requestObject?.contractType?.title);
    const [contractAmt, setContractAmt] = useState<number>(requestObject?.contractAmount);
    const onClickEdit = () => {
      setIsEditable(true);
    };
    const onClickSave = () => {
      setIsEditable(false);
    };

    const onChangeContractType = (value: any, option: any) => {
      console.log(value, option.props.dataObject);
      setContract(option.props.dataObject.title);
    };
  
    // console.debug("finalizeArray", newObject, secObject, contract);
  
    useEffect(() => {
      dispatch(getContractTypeList({ name: "contractTypeList", filters: {} }));
    }, []);

    useEffect(() => {
        setNewObject({
            "Vendor Name": requestObject?.vendor?.name,
            "Entity Id": requestObject?.entityMaster?.entityID,
            "Entity Name": requestObject?.entityMaster?.entityName,
            "Contract Type": requestObject?.contractType?.title,
            "Contract Amount":  requestObject?.contractAmount?.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD',
            }),
            "Expiry Date": requestObject?.expiringDate ? DateUtils.getDate(requestObject?.expiringDate) : "Not Available"
            // Status: requestObject?.status?.title,
          });

     
  }, [singleContractRecord])
  
    return (
      <>
        <Spin spinning={isLoading}>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <Descriptions
                size="small"
                items={Object.keys(newObject).map((key, index) => ({
                    label: key,
                    children: !isEditable ? (
                      newObject[key]
                    ) : key === "Contract Type" ? (
                      <Select
                        style={{ width: "100%" }}
                        showSearch
                        optionFilterProp="children"
                        placeholder={"Select Contract Type"}
                        defaultValue={requestObject?.contractType?.title}
                        onChange={onChangeContractType}
                      >
                        {contractTypeData &&
                          contractTypeData?.map((item: any) => (
                            <Select.Option value={item.id} dataObject={item} key={item.id}>
                              {item.title ? item.title : `Not Available ${item.id}`}
                            </Select.Option>
                          ))}
                      </Select>
                    ) : key === "Contract Amount" ? (
                      <InputNumber
                        defaultValue={requestObject?.contractAmount}
                        prefix={"$"}
                        formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                        style={{ width: "100%" }}
                        onChange={(value) => setContractAmt(value)}
                      />
                    ) 
                    
                    : (
                      newObject[key]
                    ),
                    key: `${index + 1}`,
                    span: 3,
                  }))}
                bordered
                labelStyle={{ width: "", fontWeight: "600" }}
                extra={
                    singleContractRecord?.contractHistories[2] ? (
                      <></>
                    ) : (
                      // <Flex gap="small">
                      //   <CustomButton
                      //     icon={<FaRegEdit size={15} />}
                      //     buttonTip="Edit"
                      //     size="small"
                      //     onClickFunc={() => onClickEdit()}
                      //   />
                      //   <CustomButton
                      //     icon={<FaRegSave size={15} />}
                      //     buttonTip="Save"
                      //     size="small"
                      //     outlineBtn={true}
                      //     onClickFunc={() => onClickSave()}
                      //   />
                      // </Flex>
                      <></>
                    )
                  }
                contentStyle={{ width: "60%" }}
              />
            </Col>
          </Row>
        </Spin>
      </>
    );
  };

  export default Prepared;
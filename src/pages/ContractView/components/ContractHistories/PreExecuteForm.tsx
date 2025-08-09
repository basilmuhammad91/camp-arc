import { FaRegEdit, FaRegSave } from "react-icons/fa";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { Col, DatePicker, Descriptions, Flex, InputNumber, Row, Select, Spin } from "antd";
import { useEffect, useState } from "react";
import { getContractTypeList } from "../../../../redux/actions/ContractActions";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { setStatusFinalObject } from "../../../../redux/slices/ContractSlice";
import dayjs from "dayjs";
import { dateFormat } from "../../../../utils/CommonUtils";
import DateUtils from "../../../../utils/DateUtils";

const PreExecuteForm = () => {
    const dispatch = useAppDispatch();
    const singleContractRecord = useSelector(
      (state: any) => state.contract.singleContractRecord
    );
    const isLoading = useSelector((state: any) => state.contract.isLoading);
    const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
    const contractTypeData = useSelector(
      (state: any) => state.contract.contractTypeData
    );
    const requestObject = singleContractRecord?.contractHistories[2];
    // const [isEditable] = useState<boolean>(true);
    const [contract, setContract] = useState<any>(requestObject?.contractType?.title);
    const [contractTypeID, setContractTypeID] = useState<number>(requestObject?.contractTypeID);
    const [contractAmt, setContractAmt] = useState<number>(requestObject?.contractAmount);
    const [expiryDate, setExpiryDate] = useState<any>(requestObject?.expiringDate);

    const newObject: any = {
      "Vendor Name": requestObject?.vendor?.name,
      "Entity Id": requestObject?.entityMaster?.entityID,
      "Entity Name": requestObject?.entityMaster?.entityName,
      "Contract Type": requestObject?.contractType?.title,
      "Contract Amount": requestObject?.contractAmount,
      // "Status": requestObject?.status?.title,
    };
  
    const secObject = {
      ...newObject,
      "Expiry Date": expiryDate ? expiryDate : "-",
      "Contract Amount": contractAmt,
     "Contract Type": contract
    }

    const onChangeContractType = (value: any, option: any) => {
      console.log(value, option.props.dataObject);
      setContract(option.props.dataObject.title);
      setContractTypeID(option.props.dataObject.id);
    };

    const isExecutorIdExists =
    singleContractRecord?.entityMaster?.contractApprovers?.some((item: any) => {
      const executorIDs = item.Executor.split(",").map(Number);
      return executorIDs.includes(rbacUserData?.ID);
    });
    // console.debug("finalizeArray", newObject, secObject, contract);
  
    useEffect(() => {
      dispatch(getContractTypeList({ name: "contractTypeDrp", filters: {} }));
    }, []);

    useEffect(() => {
        // const finalObject =
    dispatch(setStatusFinalObject( {
        "id": requestObject?.contractID,
        "vendorID": requestObject?.vendorID,
        "contractTypeID": contractTypeID,
        "modifiedBy": rbacUserData?.ID,
        "createdBy" : rbacUserData?.ID,
        "entityID" : requestObject?.entityMaster?.id,
        "contractAmount" : contractAmt,
        "expiringDate": expiryDate,
        "statusID": 4
    })); 

    return () => {
      dispatch(setStatusFinalObject({}))
    }
    }, [contractTypeData, requestObject, contractTypeID, contractAmt, expiryDate])
    
  
    const item = Object.keys(secObject).map((key, index) => ({
      label: key,
      children: isExecutorIdExists === false ? (
        secObject[key]
      ) : key === "Contract Type" ? (
        <Select
          style={{ width: "100%" }}
          showSearch
          optionFilterProp="children"
          placeholder={"Select Contract Type"}
          defaultValue={contract}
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
        <InputNumber defaultValue={requestObject?.contractAmount} prefix={"$"} formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} style={{width:"100%"}} onChange={(value)=> setContractAmt(value)}/>
      ) : key === "Expiry Date" ? (
        <DatePicker
          placeholder="Enter Date"
          onChange={(value) => {
            setExpiryDate(value);
          }}
          defaultValue={requestObject?.expiringDate && dayjs(requestObject?.expiringDate)}
          format={dateFormat}
          style={{ width: "100%" }}
        />
      ) : (
        secObject[key]
      ),
      key: `${index + 1}`,
      span: 3,
    }));
  
    return (
      <>
        <Spin spinning={isLoading}>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <Descriptions
                size="small"
                items={item}
                bordered
                labelStyle={{ width: "", fontWeight: "600" }}
                contentStyle={{ width: "60%" }}
              />
            </Col>
          </Row>
        </Spin>
      </>
    );
  };

  export default PreExecuteForm;
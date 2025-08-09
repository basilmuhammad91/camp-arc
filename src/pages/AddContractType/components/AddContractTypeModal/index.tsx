import React, { useCallback, useEffect, useState } from "react";
import { Button, Col, Divider, Flex, Form, Input, Modal, Row, Switch } from "antd";
// import "./EditContractTypeModal.css";
import { useDispatch, useSelector } from "react-redux";
import {
  setOpenAddContractModal,
  setOpenModal,
  setOpenSuccessModal,
} from "../../../../redux/slices/ModalSlice";
import CustomButton from "../../../../components/shared-components/CustomButton";
import ContractService from "../../../../services/ContractService";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import SuccessModal from "../../../../components/SuccessModal";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { contractTypeFormRules } from "../../../../utils/ValidationUtils";
import { setFilterChipValue } from "../../../../redux/slices/FilterSlice";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import './AddContractType.css'
export interface ContractTypeModalProps {
  func: () => void;
}
const AddContractTypeModal: React.FC<ContractTypeModalProps> = ({ func }) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [status, setStatus] = useState<boolean>(true);
  const [disable,setdisable]=React.useState(true)
  const [showNameAlert, setShowNameAlert] = React.useState<boolean>(false);
  const [emailValue, setEmailValue] = React.useState<string>("");
  const [submittable, setSubmittable] = React.useState(false);
  const [inputFields, setInputFields] = useState<string[]>([]);
  const loading = useSelector((state: any) => state.loading.loading);
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const openAddContractModal = useSelector(
    (state: any) => state.modal.openAddContractModal
  );
  const contractTypeData = useSelector(
    (state: any) => state.contract.contractTypeData
  );
  const openSuccessModal = useSelector(
    (state: any) => state.modal.openSuccessModal
  );
  const handleValuesChange = (changedValues: any, allValues: any) => {
    const value1 = allValues.title;
    const shouldDisable = !value1 
  
    setdisable(shouldDisable);
  };
  const changeName = (value: any) => {
    setEmailValue(value.target.value);
   const match =  contractTypeData.some((item: any) => {
    const propertyValue = item?.title?.toString().toLowerCase()
    console.log(propertyValue,"propertyValue")
    return propertyValue?.includes((value.target.value).toLowerCase())
  })
   if(value.target.value === ""){
    setShowNameAlert(false);
   }else{
    if(match == true){
      setShowNameAlert(true);
     }else{
      setShowNameAlert(false);
     }
   }
   
  };


  const addingNewContractType = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new ContractService().addContractType(body);
    if (data?.status === 201) {
      dispatch(setLoading(false));
      dispatch(setOpenSuccessModal(true));
      dispatch(setOpenAddContractModal(false));
      dispatch(setFilterChipValue("All"));
      func();
      form.resetFields();
    }
  };
  const onClickAddContract = (values: any) => {
    values["modifiedBy"] = rbacUserData?.ID;
    values["createdBy"] = rbacUserData?.ID;
    values["isActive"] = status
    // values["additionalFields"] = inputFields;
    const newArray = inputFields?.map((element:any) => ({ ["fieldName"]: element }));
    console.log(newArray,"newArray")
    
    const newArray1 = newArray?.map((element) => ({
      "id": 0,
      "contractTypeId": 0,
      "fieldTypeId": 1,
      "fieldName": element.fieldName
  }));
values["contractType_Fields"]=newArray1
// Display the updated array of objects
// console.log(newArray,"new");
    console.log("values==arees", values);
    addingNewContractType(values)
  };

  const onChangeSwitch = (checked: boolean) => {

    setStatus(checked);
  };
  const values = Form.useWatch([], form);
  React.useEffect(() => {
    form.validateFields({ validateOnly: true }).then(
      () => {
        setSubmittable(true);
      },
      () => {
        setSubmittable(false);
      },
    );
  }, [values]);
  useEffect(() => {
    setInputFields([])
    return () => {
      dispatch(setOpenSuccessModal(false));
    };
  }, []);
 
  useEffect(() => {
  
    return () => {
      dispatch(setOpenAddContractModal(false))
    }
  }, [])
  const handleAddField = () => {
    setInputFields([...inputFields, '']);
  };
  
  const handleInputChange = (index: number, value: string) => {
    const newInputFields = [...inputFields];
    newInputFields[index] = value;
    setInputFields(newInputFields);
  };
  
  const handleDeleteField = (index: number) => {
    const newInputFields = [...inputFields];
    newInputFields.splice(index, 1);
    setInputFields(newInputFields);
  };
  return (
    <>
      <SuccessModal status="success" title="Record Added Successfully " />
      <Modal
        centered
        open={openAddContractModal}
        width={650}
        
        onCancel={() => {
          form.resetFields();
          dispatch(setOpenAddContractModal(false));
          setShowNameAlert(false)
          setInputFields([])
        }}
        closeIcon={true}
        className=""
        maskClosable={false}
        title="Add New Contract Type"
      >
          <Divider />
        <div className="editContractDiv contractModalInnerDiv" >
          <div className="editContractInnerDiv">
            <Form
              layout="vertical"
              name="contract-type-add-form"
              onFinish={onClickAddContract}
              initialValues={{ isActive: true }}
              form={form}
              onValuesChange={handleValuesChange}
            >
            
               
              <InputFieldWidget
                name="title"
                label="Name"
                placeholder="Enter contract name"
                validationRules={contractTypeFormRules.title}
                onChange={changeName}
              />
              
              {showNameAlert ? (
                  <div style={{marginBottom:"0.5rem",padding:"6px", fontSize:"0.8rem", border:"1px solid #ffe58f", backgroundColor:"#fffbe6", borderRadius:"8px",marginTop:'-15px'}}>Name is already exist</div>
                ): null}
             
             <div>
              {inputFields.length>0?<Form.Item label="Additional Fields" style={{ fontWeight: "600" ,marginBottom:'-35px'}}></Form.Item>:''}
    
      {inputFields?.map((value, index) => (
      //  <Form.Item
      //  label={`Field ${index+1}`}
      //      style={{fontSize:'14px',fontWeight:'600'}}
           
      //  >
      <Flex justify="space-between" align="center" gap={10}>
        <Input
          key={index}
          type="text"
          value={value}
          onChange={(e) => handleInputChange(index, e.target.value)}
          style={{ margin: '10px 0' ,padding:'5px'}}
          name="fieldName"
          placeholder="Enter field name"
          required
        />
         
              <CustomButton
  onClickFunc={()=>handleDeleteField(index)}
  icon={<DeleteOutlined /> }

/>
              </Flex>
        
        //  </Form.Item>

         
      ))}
      <Flex justify="flex-end">
              <CustomButton
  onClickFunc={handleAddField}
  icon={<PlusOutlined />}

/>
              </Flex>
       {/* <Button type="primary" onClick={handleAddField}>
        Add Field
      </Button> */}
    </div>
              <Form.Item
                name="isActive"
                label={<div style={{ fontWeight: "600" }}>Status:</div>}
               
                // rules={contractTypeFormRules.isActive}
              >
                <Switch
                  checkedChildren={"Active"}
                  unCheckedChildren={"Inactive"}
                  onChange={onChangeSwitch}
                  checked={status}
                />
              </Form.Item>
           
              <Flex justify="flex-end">
              <CustomButton
  loading={loading}
  btnType="submit"
  btnName="Add"
  disabled={!submittable || showNameAlert}
/>

              </Flex>
             
            </Form>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default AddContractTypeModal;

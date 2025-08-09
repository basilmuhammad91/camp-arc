import { Divider, Flex, Form, Input, Modal, Switch, message } from "antd";
import React, { useEffect, useState } from "react";
import "./EditContractTypeModal.css";
import CustomButton from "../../../../components/shared-components/CustomButton";
import { useDispatch, useSelector } from "react-redux";
import { setOpenModal } from "../../../../redux/slices/ModalSlice";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import ContractService from "../../../../services/ContractService";
import { ContractTypeModalProps } from "../AddContractTypeModal";
import SuccessModal from "../../../../components/SuccessModal";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { contractTypeFormRules } from "../../../../utils/ValidationUtils";
import { setFilterChipValue } from "../../../../redux/slices/FilterSlice";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { stat } from "fs";
const EditContractTypeModal: React.FC<ContractTypeModalProps> = ({ func }) => {
  const dispatch = useDispatch();
  const [submittable, setSubmittable] = React.useState(true);
  const [showNameAlert, setShowNameAlert] = React.useState<boolean>(false);
  const [emailValue, setEmailValue] = React.useState<string>("");
  const [inputFields, setInputFields] = useState<string[]>([]);
  const openModal = useSelector((state: any) => state.modal.openModal);
  const loading = useSelector((state: any) => state.loading.loading);
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const selectedData = useSelector((state: any) => state.contract.selectedContractTypeData);
  console.log(selectedData,"select")
  const [form] = Form.useForm();
  const [status, setStatus] = useState<boolean>();
  // console.debug("selectedData==", state)

  const updatingNewContractType = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new ContractService().updateContractType(body, selectedData?.id);
    console.log(data,"oneaaaa")
    if (data?.status === 200) {
      dispatch(setLoading(false));
      dispatch(setOpenModal(false));
      dispatch(setFilterChipValue("All"));
      message.success("Record Updated Successfully!")
      func();
      form.resetFields();
    } 

    if(data === null ){
     message.error("Delete operation not allowed. Contracts are associated with this field");
     dispatch(setLoading(false));
      dispatch(setOpenModal(false));
    }
   
    else {
      // message.error("Delete operation not allowed. Contracts are associated with this field");
      dispatch(setLoading(false));
      dispatch(setOpenModal(false));
    }
  };
 
  
  const onClickUpdateContract = (values: any) => {
    console.log(rbacUserData, "invalid date")
    const resultArray: any[] = [];

    inputFields.forEach(fieldName => {
      const matchingField = singleContractData?.contractType_Fields?.find((item: any) => item.fieldName === fieldName);

      resultArray.push(matchingField || {
        id: 0,
        contractTypeId: selectedData?.id,
        fieldTypeId: 1,
        fieldName: fieldName,
      });
    });
    values["modifiedBy"] = rbacUserData?.ID;
    values["createdBy"] = rbacUserData?.ID;
    values["id"] = selectedData?.id;
    values["isDeleted"]=null;
    values["customerID"]=null;
    values["contractType_Fields"] = resultArray
    console.log("Updated Item===", values);

  
    console.log(resultArray, "resultArray");
    updatingNewContractType(values)
  };
  const singleContractData = useSelector(
    (state: any) => state.contract.singleContract
  );
  console.log(singleContractData.contractType_Fields, "singleContractDataaaaaaaaaaaaa")
  const onChange = (checked: boolean) => {
    setStatus(checked);
  };
  const contractTypeData = useSelector(
    (state: any) => state.contract.contractTypeData
  );
  const changeName = (value: any) => {
    setEmailValue(value.target.value);
    const match = contractTypeData.some((item: any) => {
      const propertyValue = item?.title?.toString().toLowerCase()
      console.log(propertyValue, "propertyValue")
      return propertyValue?.includes((value.target.value).toLowerCase())
    })
    if (value.target.value === "") {
      setShowNameAlert(false);
    } else {
      if (match == true) {
        setShowNameAlert(true);
      } else {
        setShowNameAlert(false);
      }
    }

  };

  useEffect(() => {
    form.setFieldsValue({
      title: selectedData?.title,
      isActive: selectedData?.isActive
    })
    setStatus(selectedData?.isActive)
  }, [selectedData])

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

    return () => {
      dispatch(setOpenModal(false))
    }
  }, [])
  // const handleAddField = () => {
  //   setInputFields([...inputFields, '']);
  // };

  // const handleInputChange = (index: number, value: string) => {
  //   const newInputFields = [...inputFields];
  //   newInputFields[index] = value;
  //   setInputFields(newInputFields);
  // };

  // const handleDeleteField = (index: number) => {
  //   const newInputFields = [...inputFields];
  //   newInputFields.splice(index, 1);
  //   setInputFields(newInputFields);
  // };
  useEffect(() => {
    if (singleContractData && singleContractData.contractType_Fields) {
      // If contract data is available, set inputFields accordingly
      setInputFields(singleContractData.contractType_Fields?.map((field: any) => field.fieldName));
    }
  }, [singleContractData]);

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
      <SuccessModal status="success" title="Successfully Update Record!" />
      <Modal
        centered
        open={openModal}
        width={650}
        onCancel={() => {
          setShowNameAlert(false)
          dispatch(setOpenModal(false))
        }}
        closeIcon={true}
        className=""
        maskClosable={false}
        title="Edit Contract Type"
      >
        <Divider />
        <div className="editContractDiv contractModalInnerDiv">
          <div className="editContractInnerDiv">
            <Form
              layout="vertical"
              name="contract-type-edit-form"
              onFinish={onClickUpdateContract}
              form={form}
            >
              <InputFieldWidget
                name="title"
                label="Name"
                placeholder="Enter contract name"
                validationRules={contractTypeFormRules.title}
                onChange={changeName}
              />
              {showNameAlert ? (
                <div style={{ marginBottom: "0.5rem", padding: "6px", fontSize: "0.8rem", border: "1px solid #ffe58f", backgroundColor: "#fffbe6", borderRadius: "8px", marginTop: '-15px' }}>Name is already exist</div>
              ) : null}


              {/* {singleContractData?.contractType_Fields.map((value:any, index:any) => (
     <Flex justify="space-between" align="center" gap={10}>
     <Input
       key={index}
       type="text"
       value={value?.fieldName}
       onChange={(e) => handleInputChange(index, e.target.value)}
       style={{ margin: '10px 0' ,padding:'5px'}}
       name="fieldName"
       placeholder="Enter field name"
     />
      
           <CustomButton
// onClickFunc={()=>handleDeleteField(index)}
icon={<DeleteOutlined /> }

/>
           </Flex>      
      ))}
 {inputFields.map((value, index) => (
    
      <Flex justify="space-between" align="center" gap={10}>
        <Input
          key={index}
          type="text"
          value={value}
          onChange={(e) => handleInputChange(index, e.target.value)}
          style={{ margin: '10px 0' ,padding:'5px'}}
          name="fieldName"
          placeholder="Enter field name"
        />
         
              <CustomButton
  onClickFunc={()=>handleDeleteField(index)}
  icon={<DeleteOutlined /> }

/>
              </Flex>
      ))}
      
      <Flex justify="flex-end">
              <CustomButton
  onClickFunc={handleAddField}
  icon={<PlusOutlined />}

/>
              </Flex> */}

              <div>
              {inputFields.length>0?<Form.Item label="Additional Fields" style={{ fontWeight: "600" ,marginBottom:'-35px'}}></Form.Item>:''}
                {inputFields?.map((value, index) => (
                  <>
                  
                  <Flex key={index} justify="space-between" align="center" gap={10}>
                    <Input
                      type="text"
                      value={value}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                      style={{ margin: '10px 0', padding: '5px' }}
                      name="fieldName"
                      placeholder="Enter field name"
                    required
                    />

                    <CustomButton onClickFunc={() => handleDeleteField(index)} icon={<DeleteOutlined />} />
                  </Flex>
                  </>
                ))}

                <Flex justify="flex-end">
                  <CustomButton onClickFunc={handleAddField} icon={<PlusOutlined />} />
                </Flex>
              </div>

              <Form.Item
                name="isActive"
                label={<div style={{ fontWeight: "600" }}>Status:</div>}
              >
                <Switch
                  checkedChildren={"Active"}
                  unCheckedChildren={"Inactive"}
                  onChange={onChange}
                  checked={status}
                />
              </Form.Item>
              <Flex justify="flex-end">
                <CustomButton
                  loading={loading}
                  btnType="submit"
                  btnName="Update"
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

export default EditContractTypeModal;

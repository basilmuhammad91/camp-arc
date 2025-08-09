import React, { useEffect, useState } from "react";
import {
  Alert,
  Checkbox,
  Col,
  Divider,
  Flex,
  Form,
  Modal,
  Radio,
  RadioChangeEvent,
  Row,
  Switch,
  message,
} from "antd";
import { useSelector } from "react-redux";
import CustomButton from "../../../../components/shared-components/CustomButton";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import {
  setOpenSuccessModal,
  setOpenUserAddEditModal,
} from "../../../../redux/slices/ModalSlice";
import { CheckboxValueType } from "antd/es/checkbox/Group";
import { setUserAction } from "../../../../redux/slices/UserSlice";
import { userFormRules } from "../../../../utils/ValidationUtils";
import UserService from "../../../../services/UserService";
import {
  getGroupList,
  getRbacUsers,
} from "../../../../redux/actions/UserActions";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import SuccessModal from "../../../../components/SuccessModal";
import Item from "antd/es/list/Item";
import { setFilterChipValue } from "../../../../redux/slices/FilterSlice";
const AddEditUserModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const [form] = Form.useForm();
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const [showEmailAlert, setShowEmailAlert] = React.useState<boolean>(false);
  const [emailValue, setEmailValue] = React.useState<string>("");
  const [status, setStatus] = React.useState<boolean>(true);
  const [submittable, setSubmittable] = React.useState(false);
  const [checkboxDisabled, setCheckboxDisabled] = React.useState<boolean>();
  const loading = useSelector((state: any) => state.loading.loading);
  const userAction = useSelector((state: any) => state.user.userAction);
  const selectedUser = useSelector((state: any) => state.user.selectedUser);
  const openUserAddEditModal = useSelector(
    (state: any) => state.modal.openUserAddEditModal
  );
  const allRbacUsers = useSelector((state: any) => state.user.allRbacUsers);

  const checkboxOption = [
    { label: "Admin", value: "Admin" },
    { label: "Contribute", value: "Contribute", disabled: checkboxDisabled },
    { label: "Read Only", value: "Read Only", disabled: checkboxDisabled },
  ];
  const getGroups = useSelector((state: any) => state.user.GroupList);
  const [selectedValue, setSelectedValue] = useState();

  const data = getGroups?.map((item: any) => ({
    label: item?.GroupName,
    value: item?.ID,
  }));

  const onChange = (e: RadioChangeEvent) => {
    console.log("selected value = ", e.target.value);
    setSelectedValue(e.target.value);
  };

  const onChangeSwitch = (checked: boolean) => {
    setStatus(checked);
  };

  // -----Add API Call----
  const createUser = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new UserService().addRbacUser(body);
    if (data?.status === 201) {
      // message.success("Add New user.");
      dispatch(setLoading(false));
      dispatch(setOpenSuccessModal(true));

      dispatch(setOpenUserAddEditModal(false));
      dispatch(setFilterChipValue("All"));
      dispatch(getRbacUsers({ name: "RBACUsersList", filters: {} }));
      form.resetFields();
    } else {
      dispatch(setLoading(false));
    }
  };
  // -----Add Func-----
  const onClickAddUser = async (values: any) => {
    values["ModifiedBy"] = rbacUserData?.ID;
    values["CreatedBy"] = rbacUserData?.ID;
    values["Inactive"] = status;
    console.debug("values user ===", values);
    values["RBAC_Users_Groups"] = [
      {
        ID: 0,
        UserId: 0,
        GroupId: values?.userRights,
        CreatedBy: rbacUserData?.ID,
        CreatedDate: null,
        ModifiedBy: rbacUserData?.ID,
        ModifiedDate: null,
        IsDeleted: null,
      },
    ];
    console.log(values, "values");
    delete values?.userRights;
    createUser(values);
  };

  // -------Update API Call----
  const updateUser = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new UserService().updateRbacUser(body, selectedUser?.ID);
    if (data?.status === 200) {
      dispatch(setLoading(false));
      dispatch(setOpenUserAddEditModal(false));
      dispatch(setFilterChipValue("All"));
      message.success("User Updated Successfully!");
      form.resetFields();
      dispatch(getRbacUsers({ name: "RBACUsersList", filters: {} }));
    } else {
      dispatch(setLoading(false));
    }
  };
  // -----Update Func-----
  const onClickUpdateUser = async (values: any) => {
    values["ID"] = selectedUser?.ID;
    values["FullName"] = selectedUser?.FullName;
    values["ModifiedBy"] = rbacUserData?.ID;
    values["ModifiedDate"] = selectedUser?.ModifiedDate;
    values["CreatedBy"] = rbacUserData?.ID;
    values["CreatedDate"] = selectedUser?.ModifiedDate;
    values["IsDeleted"] = selectedUser?.IsDeleted;
    values["IsSystemGenerated"] = selectedUser?.IsSystemGenerated;
    values["Password"] = selectedUser?.Password;
    values["Phone"] = selectedUser?.Phone;
    values["ShortCode"] = selectedUser?.ShortCode;
    values["AzObjectId"] = selectedUser?.AzObjectId;
    values["tid"] = selectedUser?.tid;
    values["CustomerID"] = selectedUser?.CustomerID;
    values["EntryNo"] = selectedUser?.EntryNo;
    values["Scode"] = selectedUser?.Scode;
    values["isowner"] = selectedUser?.isowner;
    values["RBAC_Users_Groups"] = [
      {
        ID: 0,
        UserId: selectedUser?.ID,
        GroupId: values?.userRights,
        CreatedBy: rbacUserData?.ID,
        CreatedDate: null,
        ModifiedBy: rbacUserData?.ID,
        ModifiedDate: null,
        IsDeleted: null,
      },
    ];
    delete values?.userRights;
    console.log("values update ===", values);
    updateUser(values);
  };

  useEffect(() => {
    if (userAction === "edit") {
      const userRight = selectedUser.RBAC_Users_Groups.map(
        (item: any) => item?.GroupId
      );
      const right = userRight.join(",");
      form.setFieldsValue({
        Inactive: selectedUser?.Inactive,
        FirstName: selectedUser?.FirstName,
        FullName: selectedUser?.FullName,
        LastName: selectedUser?.LastName,
        Email: selectedUser?.Email,
        userRights: parseInt(right),
      });
    }
  }, [selectedUser, userAction]);

  React.useEffect(() => {
    if (userAction === "edit") {
      setStatus(selectedUser?.Inactive);
      if (selectedUser?.userRights?.includes("Admin")) {
        setCheckboxDisabled(true);
      } else {
        setCheckboxDisabled(false);
      }
    } else {
      setStatus(true);
      form.resetFields();
      setCheckboxDisabled(false);
    }
  }, [userAction, selectedUser]);

  const onChangeEmail = (value: any) => {
    setEmailValue(value.target.value);
   const match =  allRbacUsers.some((item: any) => {
    const propertyValue = item?.Email?.toString().toLowerCase()
    console.log(propertyValue,"propertyValue")
    return propertyValue?.includes((value.target.value).toLowerCase())
  })
   if(value.target.value === ""){
    setShowEmailAlert(false);
   }else{
    if(match == true){
      setShowEmailAlert(true);
     }else{
      setShowEmailAlert(false);
     }
   }
   
  };

  // console.log("showEmailAlert===", emailValue);

  useEffect(() => {}, [userAction]);
  useEffect(() => {
    return () => {
      dispatch(setOpenUserAddEditModal(false));
      dispatch(setUserAction(null));
      dispatch(setOpenSuccessModal(false));
    };
  }, []);

  useEffect(() => {
    dispatch(getGroupList({ name: "groupList", filters: {} }));
  }, []);
  const values = Form.useWatch([], form);
  React.useEffect(() => {
    if(userAction === "add"){
      
        form.validateFields({ validateOnly: true }).then(
          () => {
            setSubmittable(true);
          },
          () => {
            setSubmittable(false);
          },
        );
      
    
  }
  else{
    form.validateFields({ validateOnly: true }).then(
      () => {
        setSubmittable(true);
      },
      () => {
        setSubmittable(false);
      },
    );
  }
  }, [values,userAction]);
  

  return (
    <>
      <SuccessModal status="success" title="New User Add Successfully!" />
      <Modal
        centered
        open={openUserAddEditModal}
        width={700}
        onCancel={() =>{ dispatch(setOpenUserAddEditModal(false))
        form.resetFields()
        setShowEmailAlert(false)
        }}
        closeIcon={true}
        maskClosable={false}
        title={userAction === "add" ? "Add User" : "Edit User"}
      >
        <Divider />
        <div className="vendorModalInnerDiv">
          <Form
            layout="vertical"
            name={`coi-${userAction}-form`}
            onFinish={userAction === "add" ? onClickAddUser : onClickUpdateUser}
            form={form}
          >
            <Row gutter={[16, 16]}>
              
             
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12} >
                <InputFieldWidget
                  name="FirstName"
                  label="First Name"
                  placeholder="Enter first name"
                  validationRules={userFormRules.firstName}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <InputFieldWidget
                  name="LastName"
                  label="Last Name"
                  placeholder="Enter last name"
                  validationRules={userFormRules.lastName}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <InputFieldWidget
                  name="Email"
                  label="Email"
                  placeholder="Enter email"
                  validationRules={userFormRules.email}
                  onChange={onChangeEmail}
                />
                {showEmailAlert ? (
                  <div style={{marginBottom:"0.5rem",padding:"6px", fontSize:"0.8rem", border:"1px solid #ffe58f", backgroundColor:"#fffbe6", borderRadius:"8px",marginTop:'-15px'}}>Email is already exist</div>
                ): null}
              </Col>
              {/* <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <Form.Item
                  name="isActive"
                  label={<div style={{ fontWeight: "600" }}>Status:</div>}
                >
                  <Radio.Group options={options} onChange={onChange1} />
                </Form.Item>
              </Col> */}
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <Form.Item
                  name="userRights"
                  label={<div style={{ fontWeight: "600" }}>Permission</div>}
                  rules={userFormRules.userRights}
                >
                  {/* <Checkbox.Group
                    options={data}
                    onChange={onChange}
                  /> */}
                  <Radio.Group
                    options={data}
                    onChange={onChange}
                    value={selectedValue}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <Form.Item
                  name="Inactive"
                  label={<div style={{ fontWeight: "600" }}>Status:</div>}
                >
                  <Switch
                    checkedChildren={"Active"}
                    unCheckedChildren={"Inactive"}
                    onChange={onChangeSwitch}
                    checked={status}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Flex justify="flex-end">
              <CustomButton
                loading={loading}
                btnType="submit"
                btnName={userAction === "add" ? "Add" : "Update"}
                // disabled={showEmailAlert}
                disabled={!submittable || showEmailAlert}
              />
            </Flex>
          </Form>
        </div>
      </Modal>
    </>
  );
};

export default AddEditUserModal;

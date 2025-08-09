import React, { useCallback, useEffect } from "react";
import CustomButton from "../../../../components/shared-components/CustomButton";
import {
  Col,
  Divider,
  Flex,
  Form,
  Modal,
  Row,
  message,
  Select,
  Spin,
} from "antd";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { useSelector } from "react-redux";
import { setOpenSuccessModal, setOpenUserAddEditModal } from "../../../../redux/slices/ModalSlice";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import { getAllRegions } from "../../../../redux/actions/RegionActions";
import { AddEntityRules } from "../../../../utils/ValidationUtils";
import MasterService from "../../../../services/MasterService";
import { Switch } from "antd";
import { getAllMarkets } from "../../../../redux/actions/MarketActions";
import { getRbacUsers } from "../../../../redux/actions/UserActions";
import { EntityRules } from "../../../../utils/ValidationUtils";
import { getMasterList } from "../../../../redux/actions/MasterActions";
import SuccessModal from "../../../../components/SuccessModal";

const AddEntityModal = () => {
  const dispatch = useAppDispatch();
  const [form] = Form.useForm();
  const { Option } = Select;
  const [disable, setdisable] = React.useState(true);
  const [showIdAlert, setShowIdAlert] = React.useState<boolean>(false);
  const [emailValue, setEmailValue] = React.useState<string>("");
  const userAction = useSelector((state: any) => state.user.userAction);
  const selectedUser = useSelector((state: any) => state.user.selectedUser);

  const openUserAddEditModal = useSelector(
    (state: any) => state.modal.openUserAddEditModal
  );
  const allRbacUsers = useSelector((state: any) => state.user.allRbacUsers);
  console.log(allRbacUsers,"allRbacUsers")

  const [status, setStatus] = React.useState<boolean>(true);
  const allRegionList = useSelector((state: any) => state.region.allRegionList);
  const loading = useSelector((state: any) => state.loading.loading);
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const isLoadingSingleRecord = useSelector(
    (state: any) => state.master.isLoadingSingleRecord
  );
  const openSuccessModal = useSelector(
    (state: any) => state.modal.openSuccessModal
  );
  const [submittable, setSubmittable] = React.useState(false);
  const allMarketList = useSelector((state: any) => state.market.allMarketList);
  const entityData = useSelector((state: any) => state.master.getEntityData);
  console.log(entityData, "entityData");
  const data = entityData?.contractApprovers;
  const MasterListData = useSelector(
    (state: any) => state.master.masterListData
  );
  // -----Add API Call----
  const onChange = (checked: boolean) => {
    setStatus(checked);
  };
  const onChangeId = (value: any) => {
    console.log(value.target.value, "value.target.value")
    setEmailValue(value.target.value);
    const match = MasterListData.some((item: any) => {
      const propertyValue = item?.entityID.toLowerCase()
      console.log(propertyValue, "propertyValue")
      return propertyValue?.includes((value.target.value).toLowerCase())
    })
    if (value.target.value === "") {
      setShowIdAlert(false);
    } else {
      if (match == true) {
        setShowIdAlert(true);
      } else {
        setShowIdAlert(false);
      }
    }
  };
  const addEntity = async (values: any) => {
    const pre = values.Preparer;
    const Preparer = pre.join(",");
    const rev = values.Reviewer;
    const Reviewer = rev.join(",");
    const exe = values.Executor;
    const Executor = exe.join(",");
    values["id"] = 0;
    values["createdBy"] = rbacUserData?.ID;
    values["modifiedBy"] = rbacUserData?.ID;

    values["contractApprovers"] = [
      {
        Preparer: Preparer,
        Reviewer: Reviewer,
        Executor: Executor,
        entityMasterID: values.id,
        id: values.id,
        createdBy: values.createdBy,
        modifiedBy: values.modifiedBy,
      },
    ];
    delete values.Preparer;
    delete values.Reviewer;
    delete values.Executor;
    console.log(values, "val");
    dispatch(setLoading(true));
    const data = await new MasterService().addEntityMaster(values);
    if (data?.status === 201) {
      dispatch(setLoading(false));
      // message.success("Add New Entity.");
      dispatch(setLoading(false));
      dispatch(setOpenSuccessModal(true));
      dispatch(getMasterList({ name: "entityMasterList", filters: {} }));
      form.resetFields();
      dispatch(setOpenUserAddEditModal(false));
    } else {
      dispatch(setLoading(false));
    }
  };

  const onClickUpdatEntity = async (values: any) => {
    const updateId = data?.map((item: any) => item.id);
    const Id = updateId.join(",");
    const pre = values.Preparer;
    const Preparer = pre.join(",");
    const rev = values.Reviewer;
    const Reviewer = rev.join(",");
    const exe = values.Executor;
    const Executor = exe.join(",");

    values["id"] = entityData.id;
    values["createdBy"] = rbacUserData?.ID;
    values["modifiedBy"] = rbacUserData?.ID;
    values["contractApprovers"] = [
      {
        Preparer: Preparer,
        Reviewer: Reviewer,
        Executor: Executor,
        entityMasterID: entityData.id,
        id: Id,
        createdBy: values.createdBy,
        modifiedBy: values.modifiedBy,
      },
    ];
    delete values.Preparer;
    delete values.Reviewer;
    delete values.Executor;
    console.log(values, "val");
    dispatch(setLoading(true));
    const updateData = await new MasterService().updateEntityMaster(
      values,
      entityData.id
    );

    if (updateData?.status === 200) {
      form.resetFields();
      dispatch(setLoading(false));
      dispatch(getMasterList({ name: "entityMasterList", filters: {} }));
      dispatch(setOpenUserAddEditModal(false));
      message.success("Record Updated Successfully!")
    }
  };
  const handleRegionChange = (value: string) => { };
  useEffect(() => {
    dispatch(getAllMarkets());
    dispatch(getAllRegions());
    dispatch(getRbacUsers({ name: "RBACUsersList", filters: {} }));
  }, []);

  useEffect(() => {
    if (userAction === "edit") {
      const convert = data?.map((item: any) => item.Preparer);
      const arrayPreparer = convert ? convert[0].split(",")?.map(Number) : null;
      const Review = data?.map((item: any) => item.Reviewer);
      const arrayReviewer = Review ? Review[0].split(",")?.map(Number) : null;
      const Execute = data?.map((item: any) => item.Executor);
      const arrayExecutor = Execute ? Execute[0].split(",")?.map(Number) : null;
      form.setFieldsValue({
        entityID: selectedUser?.entityID,
        entityName: selectedUser?.entityName,
        regionID: entityData?.regionID,
        marketID: entityData?.marketID,
        Preparer: arrayPreparer,
        Reviewer: arrayReviewer,
        Executor: arrayExecutor,
      });
    } else {
      form.resetFields();
    }
  }, [selectedUser, userAction, entityData]);
  const values = Form.useWatch([], form);

  React.useEffect(() => {
    form.validateFields({ validateOnly: true }).then(
      () => {
        setSubmittable(true);
      },
      () => {
        setSubmittable(false);
      }
    );
  }, [values]);
  useEffect(() => {
    return () => {
      dispatch(setOpenSuccessModal(false));
    };
  }, []);

  return (
    <>
      <SuccessModal status="success" title="Record Added Successfully " />
      <Modal
        centered
        open={openUserAddEditModal}
        width={900}
        onCancel={() => {
          setShowIdAlert(false)
          dispatch(setOpenUserAddEditModal(false))
          form.resetFields()

        }}
        closeIcon={true}
        maskClosable={false}
        title={userAction === "add" ? "Add Entity" : "Edit Entity"}
      >
        <Divider />
        <Spin spinning={isLoadingSingleRecord}>
          <div className="vendorModalInnerDiv">
            <Form
              layout="vertical"
              name="entity-form"
              form={form}
              onFinish={userAction === "add" ? addEntity : onClickUpdatEntity}
              initialValues={{ isActive: true }}
            // onValuesChange={handleValuesChange}
            >
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <InputFieldWidget
                    name="entityID"
                    label="Entity Id"
                    placeholder="Enter entity id "
                    validationRules={AddEntityRules.Entityid}
                    onChange={onChangeId}
                  />
                  {showIdAlert ? (
                    <div style={{ marginBottom: "0.5rem", padding: "6px", fontSize: "0.8rem", border: "1px solid #ffe58f", backgroundColor: "#fffbe6", borderRadius: "8px", marginTop: '-15px' }}>Entity Id is already exist</div>
                  ) : null}
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <InputFieldWidget
                    name="entityName"
                    label="Entity Name "
                    placeholder="Enter entity name "
                    validationRules={AddEntityRules.EntityName}
                  />
                </Col>

                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <Form.Item
                    label={<div style={{ fontWeight: "600" }}>Region</div>}
                    rules={AddEntityRules.RegionName}
                    name="regionID"
                  >
                    <Select
                      style={{ width: "100%" }}
                      showSearch
                      optionFilterProp="children"
                      allowClear
                      placeholder={"Select Entity"}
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
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <Form.Item
                    label={<div style={{ fontWeight: "600" }}>Market</div>}
                    rules={AddEntityRules.MarketName}
                    name="marketID"
                  >
                    <Select
                      style={{ width: "100%" }}
                      showSearch
                      optionFilterProp="children"
                      allowClear
                      placeholder={"Select Entity"}
                    >
                      {allMarketList &&
                        allMarketList?.map((item: any) => (
                          <Option value={item.id} key={item.id}>
                            {item.title}
                          </Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col>
                  <Form.Item
                    name="isActive"
                    label={<div style={{ fontWeight: "600" }}>Status:</div>}
                    rules={AddEntityRules.Status}
                  >
                    <Switch
                      checkedChildren={"Active"}
                      unCheckedChildren={"Inactive"}
                      onChange={onChange}
                      checked={status}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <div style={{ fontSize: '16px', fontWeight: '600', lineHeight: '24px' }}>Approvers</div>
              <Divider />
              <Row gutter={[16, 16]}>

                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <Form.Item
                    label={<div style={{ fontWeight: "600" }}>Preparer</div>}
                    rules={EntityRules.Preparer}
                    name="Preparer"
                  >
                    <Select
                      style={{ width: "100%" }}
                      showSearch
                      optionFilterProp="children"
                      allowClear
                      placeholder={"Select"}
                      mode="multiple"
                    >
                      {allRbacUsers &&
                        allRbacUsers?.map((item: any) => (
                          <Option value={item.ID} key={item.ID}>
                            {item.FullName}
                          </Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <Form.Item
                    label={<div style={{ fontWeight: "600" }}>Reviewer</div>}
                    rules={EntityRules.Reviewer}
                    name="Reviewer"
                  >
                    <Select
                      style={{ width: "100%" }}
                      showSearch
                      optionFilterProp="children"
                      allowClear
                      placeholder={"Select"}
                      mode="multiple"
                    >
                      {allRbacUsers &&
                        allRbacUsers?.map((item: any) => (
                          <Option value={item.ID} key={item.ID}>
                            {item.FullName}
                          </Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <Form.Item
                    label={<div style={{ fontWeight: "600" }}>Executor</div>}
                    rules={EntityRules.Executer}
                    name="Executor"
                  >
                    <Select
                      style={{ width: "100%" }}
                      showSearch
                      optionFilterProp="children"
                      allowClear
                      placeholder={"Select"}
                      mode="multiple"
                    >
                      {allRbacUsers &&
                        allRbacUsers?.map((item: any) => (
                          <Option value={item.ID} key={item.ID}>
                            {item.FullName}
                          </Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Flex justify="flex-end">
                <CustomButton
                  loading={loading}
                  btnType="submit"
                  btnName={userAction === "add" ? "Add" : "Update"}
                  disabled={!submittable || showIdAlert}
                />
              </Flex>
            </Form>
          </div>
        </Spin>
      </Modal>
    </>
  );
};

export default AddEntityModal;

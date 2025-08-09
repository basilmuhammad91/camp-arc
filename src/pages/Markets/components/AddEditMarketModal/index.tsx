import React, { useCallback, useEffect } from 'react'
import CustomButton from '../../../../components/shared-components/CustomButton'
import { Col, Divider, Flex, Form, Modal, Row, message } from 'antd'
import InputFieldWidget from '../../../../components/shared-components/InputFieldWidget'
import { useSelector } from 'react-redux'
import { setOpenSuccessModal, setOpenUserAddEditModal } from '../../../../redux/slices/ModalSlice'
import { useAppDispatch } from '../../../../utils/ReduxUtils'
import RegionService from '../../../../services/RegionService'
import { setLoading } from '../../../../redux/slices/LoadingSlice'
import { getAllRegions } from '../../../../redux/actions/RegionActions'
import { marketRules, regionRules } from '../../../../utils/ValidationUtils'
import MarketService from '../../../../services/MarketService'
import { getAllMarkets } from '../../../../redux/actions/MarketActions'
import SuccessModal from '../../../../components/SuccessModal'

const AddEditMarketModal = () => {
  const dispatch = useAppDispatch();
  const [form] = Form.useForm();
  const [disable, setdisable] = React.useState(true)
  const [showNameAlert, setShowNameAlert] = React.useState<boolean>(false);
  const [emailValue, setEmailValue] = React.useState<string>("");
  const userAction = useSelector((state: any) => state.user.userAction);
  const selectedUser = useSelector((state: any) => state.user.selectedUser);
  const openUserAddEditModal = useSelector(
    (state: any) => state.modal.openUserAddEditModal
  );
  const [submittable, setSubmittable] = React.useState(false);
  const loading = useSelector((state: any) => state.loading.loading);
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const openSuccessModal = useSelector(
    (state: any) => state.modal.openSuccessModal
  );
  // -----Add API Call----
  const createMarket = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new MarketService().createNewMarket(body);
    if (data?.status === 201) {
      // message.success("Add New Market.");
      dispatch(setLoading(false));
      dispatch(setOpenSuccessModal(true));
      dispatch(setOpenUserAddEditModal(false));
      dispatch(getAllMarkets());
      form.resetFields();
    } else {
      dispatch(setLoading(false));
    }
  };
  // -----Add Func-----
  const onClickAddRegion = async (values: any) => {
    values["createdBy"] = rbacUserData?.ID;
    values["modifiedBy"] = rbacUserData?.ID;
    // values["createdBy"] = 4;
    // values["modifiedBy"] = 4;
    console.debug("values user ===", values);
    createMarket(values);
  };

  // -------Update API Call----
  const updateMarket = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new MarketService().updateMarket(
      body,
      selectedUser?.id
    );
    if (data?.status === 200) {
      dispatch(setLoading(false));
      dispatch(setOpenUserAddEditModal(false));
      message.success("Record Updated Successfully!")
      dispatch(getAllMarkets());
    } else {
      dispatch(setLoading(false));
    }
  };
  const handleValuesChange = (changedValues: any, allValues: any) => {
    const value1 = allValues.title;
    const shouldDisable = !value1

    setdisable(shouldDisable);
  };
  // -----Update Func-----
  const onClickUpdateMarket = async (values: any) => {
    values["modifiedBy"] = rbacUserData?.ID;
    values["id"] = selectedUser?.id;
    console.debug("values update ===", values);
    updateMarket(values);
  };
  const allMarketList = useSelector((state: any) => state.market.allMarketList);
  const changeName = (value: any) => {
    setEmailValue(value.target.value);
   const match =  allMarketList.some((item: any) => {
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
  useEffect(() => {
    if (userAction === "edit") {
      form.setFieldsValue({
        title: selectedUser?.title,
      })
    } else {
      form.resetFields();
    }
  }, [selectedUser, userAction])
  
  const values = Form.useWatch([], form);
  React.useEffect(() => {
    if (userAction === "add") {

      form.validateFields({ validateOnly: true }).then(
        () => {
          setSubmittable(true);
        },
        () => {
          setSubmittable(false);
        },
      );
    }
    else {
      form.validateFields({ validateOnly: true }).then(
        () => {
          setSubmittable(true);
        },
        () => {
          setSubmittable(false);
        },
      );
    }
  }, [values, userAction]);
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
        width={500}
        onCancel={() => {
          setShowNameAlert(false)
     
          dispatch(setOpenUserAddEditModal(false))}}
        closeIcon={true}
        maskClosable={false}
        title={userAction === "add" ? "Add Market"    : "Edit Market"}
        
      >
        <Divider />
        <div className="vendorModalInnerDiv">
          <Form
            layout="vertical"
            name="market-form"
            onFinish={userAction === "add" ? onClickAddRegion : onClickUpdateMarket}
            form={form}
          >
            <Row>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <InputFieldWidget
                  name="title"
                  label="Name"
                  placeholder="Enter market name "
                  validationRules={marketRules.title}
onChange={changeName}
                />
                 {showNameAlert ? (
                  <div style={{marginBottom:"0.5rem",padding:"6px", fontSize:"0.8rem", border:"1px solid #ffe58f", backgroundColor:"#fffbe6", borderRadius:"8px",marginTop:'-15px'}}>Name is already exist</div>
                ): null}
              </Col>
            </Row>
            <Flex justify="flex-end">
              <CustomButton
                loading={loading}
                btnType="submit"
                btnName={userAction === "add" ? "Add" : "Update"}
                disabled={!submittable || showNameAlert }
              />
            </Flex>
          </Form>
        </div>
      </Modal>
    </>
  )
}

export default AddEditMarketModal
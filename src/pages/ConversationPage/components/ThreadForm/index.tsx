import React, { useEffect, useState } from "react";
import { Button, Col, Flex, Form, Input, Row, Select, message } from "antd";
import FormContentWidget from "../../../../components/FormContentWidget";
import TextArea from "antd/es/input/TextArea";
import InputFieldWidget from "../../../../components/shared-components/InputFieldWidget";
import { useParams } from "react-router-dom";
import { useAppDispatch } from "../../../../utils/ReduxUtils";
import { useSelector } from "react-redux";
import { setOpenCreateThreadModal, setOpenSuccessModal } from "../../../../redux/slices/ModalSlice";
import CustomButton from "../../../../components/shared-components/CustomButton";
import ConversationService from "../../../../services/ConversationService";
import { setLoading } from "../../../../redux/slices/LoadingSlice";
import { getAllThreadsById } from "../../../../redux/actions/ConversationActions";
import { threadFormRules } from "../../../../utils/ValidationUtils";
import { notAvailable } from "../../../../utils/CommonUtils";
import SuccessModal from "../../../../components/SuccessModal";
import { getRbacUserById } from "../../../../redux/actions/UserActions";

// interface Stepper {
//   title: string;
// }
// interface ContractFormProps {
//   onNextFunc?: () => void;
//   currentState: number;
//   steps: Stepper[];
//   onPrevFunc?: () => void;
// }

const entityList = [
  { id: 101, name: "Albany" },
  { id: 102, name: "Elliot" },
  { id: 103, name: "Dexter" },
  { id: 104, name: "Balboa" },
  { id: 105, name: "Oberlin" },
];

const ThreadForm = () => {
  const { Option } = Select;
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const params = useParams();
  // const [editArray, setEditArray] = useState<[]|undefined>();
  const isLoading = useSelector((state: any) => state.loading.loading);
  const allRbacUsers = useSelector((state: any) => state.user.allRbacUsers);
  const rbacUserData = useSelector((state: any) => state.user.rbacUserData);
  const userAction = useSelector((state: any) => state.user.userAction);
  const selectedThread = useSelector(
    (state: any) => state.conversation.selectedThread
  );

  // ------Create Form Functions------
  const createNewThread = async (body: any) => {

    dispatch(setLoading(true));
    const data = await new ConversationService().createConversation(body);
    if (data?.status === 201) {
      dispatch(setLoading(false));
      // message.success("New Thread Created");
      dispatch(setOpenSuccessModal(true));
      dispatch(setOpenCreateThreadModal(false));
      dispatch(
        getAllThreadsById({
          name: "conversationByContractID",
          filters: { contractID: params.id ,azobjectid:rbacUserData?.AzObjectId},
        })
      );
      form.resetFields();
    } else {
      dispatch(setLoading(false));
      message.warning("You are unable to create thread. Please Try Again!");
    }
  };

  const submitThreadForm = (values: any) => {
    // const stringArray = values.receipentsID
    //   ?.map((number: number) => String(number))
    //   .join(",");
    values["receipentsID"] = values.receipentsID?.map((item: any) => item.value).join(',');
    values["contractID"] = params.id;
    values["createdBy"] = rbacUserData?.ID;
    values["modifiedBy"] = rbacUserData?.ID;
    createNewThread(values);
    console.debug("Add thread Form===", values);
  };

  // ------Update Form Functions------
  const editThreadForm = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new ConversationService().updateConversation(
      body,
      selectedThread?.id
    );
    if (data?.status === 200) {
      dispatch(setLoading(false));
      message.success("Thread Updated Successfully");
      dispatch(setOpenCreateThreadModal(false));
      // dispatch(
      //   getAllThreadsById({
      //     name: "conversationByContractID",
      //     filters: { contractID: params.id },
      //   })
      // );
      dispatch(
        getAllThreadsById({
          name: "conversationByContractID",
          filters: { contractID: params.id ,azobjectid:rbacUserData?.AzObjectId},
        })
      );
      form.resetFields();
    } else {
      dispatch(setLoading(false));
      message.warning("You are unable to update thread. Please Try Again!");
    }
  };

  const submitUpdateThreadForm = (values: any) => {
    values["receipentsID"] = values.receipentsID?.map((item: any) => item.value).join(',');
    values["contractID"] = params.id;
    values["createdBy"] = rbacUserData?.ID;
    values["modifiedBy"] = rbacUserData?.ID;
    console.debug("Edit thread Form===", values);
    editThreadForm(values);
  };

  const onChangeEntity = (value: any, option: any) => {  };

  useEffect(() => {
    if (userAction === "edit") {
      const idString = selectedThread?.receipentsID;
      const nameString = selectedThread?.receipentsName;
      // Split the comma-separated strings into arrays
      const idArray = idString?.split(",");
      const nameArray = nameString?.split(",");
      // Create an array of objects by mapping over one of the arrays (assuming both arrays are of the same length)
      const resultArray = idArray?.map((id:any, index: any) => ({
        ID: id.trim(), // Trim to remove any leading or trailing spaces
        FullName: nameArray[index].trim(), // Trim to remove any leading or trailing spaces
      }));

      // setEditArray(resultArray)
      console.log(resultArray);

      form.setFieldsValue({
        Title: selectedThread?.title,
        description: selectedThread?.description,
        receipentsID: resultArray?.map((item:any) => ({
          value: Number(item.ID),
          label: item.FullName,
        }))
      });
    } else {
      form.resetFields();
    }
  }, [selectedThread, userAction]);
  const openCreateThreadModal = useSelector(
    (state: any) => state.modal.openCreateThreadModal
  );
  useEffect(() => {
    if(userAction === "add"){
    form.resetFields();
  }
  }, [openCreateThreadModal])
  useEffect(() => {
    return () => {
      dispatch(setOpenSuccessModal(false));
    };
  }, []);
  const decodedToken = useSelector((state: any) => state.user.decodedToken);

useEffect(() => {
  const rbacUser = {
    name: "findUserByAzID",
    filters: {
      azobjectid: decodedToken?.sub,
    },
  };
  dispatch(getRbacUserById(rbacUser));
 
}, [])


  return (
    <div className="contractFormContentDiv" style={{ marginTop: "1.5rem" }}>
       <SuccessModal status="success" title="Thread Created Successfully " />
      <FormContentWidget
        heading={
          userAction === "add"
            ? "Create New Thread"
            : `Edit ${notAvailable(selectedThread?.title)} Thread`
        }
        paragraph="Let's initiate a new thread for discussion. Please feel free to share your thoughts and ideas."
      />
      <br />
      <Form
        form={form}
        layout="vertical"
        name="create-thread-form"
        onFinish={
          userAction === "add" ? submitThreadForm : submitUpdateThreadForm
        }
        // initialValues={{ "receipentsID": selectedThread?.receipentsName?.split(',')}}
      >
        <div style={{ padding: "10px" }}>
          <Row>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <Form.Item
                name="receipentsID"
                label={<div style={{ fontWeight: "600" }}>Recipient</div>}
                rules={threadFormRules.receipentsID}
              >
                <Select
                  style={{ width: "100%" }}
                  showSearch
                  optionFilterProp="children"
                  placeholder={"Select Recipient"}
                  filterOption={(input, option) =>
                    option?.children
                      ?.toLowerCase()
                      .toUpperCase()
                      .includes(input.toLowerCase().toUpperCase())
                  }
                  onChange={onChangeEntity}
                  mode="multiple"
                  labelInValue 
                  // value={editArray?.map((item:any) => ({
                  //   key: item.ID, // Convert ID to string
                  //   label: item.FullName,
                  // }))}
                  // value={[{ID:2, FullName: "Safwan Abid"}, {ID:3, FullName:"Usama Jadi"}]}
                  // defaultValue={userAction === "edit" && selectedThread?.receipentsName?.split(',')}
                >
                  {allRbacUsers &&
                    allRbacUsers?.map((item: any) => (
                      <Option value={item.ID} key={item.ID}>

                      {`${item.FullName}  -  ${item?.Email}`}
                       
                      </Option>
                    ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <InputFieldWidget
                name="Title"
                placeholder="Enter conversion subject"
                label="Thread Subject"
                validationRules={threadFormRules.Title}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
              <InputFieldWidget
                textAreaField={true}
                fieldRows={4}
                name="description"
                label="Short Description"
                placeholder="Description..."
                validationRules={threadFormRules.description}
              />
            </Col>
          </Row>
          <Flex justify="end" style={{ paddingBottom: "0.5rem" }}>
            {/* <Button htmlType="submit" className="customBtn">
              Create
            </Button> */}
            <CustomButton
              btnType="submit"
              btnName={userAction === "add" ? "Create" : "Update"}
              loading={isLoading}
            />
          </Flex>
        </div>
      </Form>
    </div>
  );
};

export default ThreadForm;

import React, { useCallback, useState } from 'react';
import { Button, Drawer } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { setfilterDrawerOpen } from '../../../../redux/slices/FilterDrawerSlice';
import CustomButton from '../../../../components/shared-components/CustomButton';
import { Flex, Form, Select, Divider, Row, Col } from "antd";
import GetHelpService from '../../../../services/GetHelpService';
import { setAllMarketList } from '../../../../redux/slices/MarketSlice';
import { setAllRbacUsers } from '../../../../redux/slices/UserSlice';
import { setLoading } from '../../../../redux/slices/LoadingSlice';
import { setFilterChipValue, setfilterUserData } from '../../../../redux/slices/FilterSlice';
import { setInputData } from '../../../../redux/slices/SearchFilterSlice';
const FilterDrawer: React.FC = () => {
    const [form] = Form.useForm();
    const { Option } = Select;
    const dispatch = useDispatch();

    const [selectedNames, setSelectedNames] = useState<string[]>([]);
    const [selectedEmail, setSelectedEmail] = useState<string[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
    const [uniqueNames, setUniqueNames] = useState<string[]>([]);
    const [uniqueEmail, setUniqueEmail] = useState<string[]>([]);
    const [uniqueStatus, setUniqueStatus] = useState<string[]>([]);
 
    const openSuccessModal = useSelector(
        (state: any) => state.filterDrawer.filterDrawerOpen
    );
    const loading = useSelector((state: any) => state.loading.loading);


    const onClose = () => {
        dispatch(setfilterDrawerOpen(false))
    };


    const handleUserChange = (value: string | string[], name: string) => {
        const selectedValues = Array.isArray(value) ? value : [value];

        switch (name) {
            case "Name":
                setSelectedNames(selectedValues);
                break;
            case "Email":
                setSelectedEmail(selectedValues);
                break;
                case "Status":
                    setSelectedStatus(selectedValues);
                    break;

            default:
                break;
        }
    };

    const handleDeselect = (value: string, name: string) => {

        switch (name) {
            case "Name":
                setSelectedNames((prevSelectedNames) =>
                    prevSelectedNames.filter((item) => item !== value)
                );
                break;
            case "Email":
                setSelectedEmail((prevSelectedEmail) =>
                prevSelectedEmail.filter((item) => item !== value)
                );
                break;
                case "Status":
                    setSelectedStatus((prevSelectedStatus) =>
                    prevSelectedStatus.filter((item) => item !== value)
                    );
                    break;
            default:
                break;
        }
    };

    const fetchData = async () => {
        try {
            const response = await new GetHelpService().getHelpData("RBACUsersList", {});
            const fetchedData = response?.data?.value || [];
            dispatch(setAllRbacUsers(fetchedData));
            dispatch(setFilterChipValue("All"));
            dispatch(setfilterUserData(null));
            dispatch(setInputData(""))


            const Name = new Set(fetchedData.map((entity: any) => entity.FullName) as string[]);
            setUniqueNames(Array.from(Name));

            const Email = new Set(fetchedData.map((entity: any) => entity?.Email) as string[]);
            setUniqueEmail(Array.from(Email));
            const Status = new Set(fetchedData.map((entity: any) => entity?.Inactive) as string[]);
            setUniqueStatus(Array.from(Status));
            console.log(uniqueStatus,"unique")
          

        } catch (error) {
            console.error('Error fetching data:', error);

        }
    }
    const ChipsList = useSelector(
        (state: any) => state.FilterChips.filterChipsData
      );
    const filter = async () => {
   if(ChipsList.length > 0){
    dispatch(setLoading(true));
    const data = await new GetHelpService().getHelpData("RBACUsersList", {});;


    if (selectedNames.length === 0 && selectedEmail.length === 0 && selectedStatus.length === 0) {
        dispatch(setAllRbacUsers(ChipsList));
        dispatch(setLoading(false));
        // dispatch(setFilterChipValue("All"));
        dispatch(setInputData(""))
    } 
    
    else {
        const filteredDocuments = ChipsList.filter((item: any) => {
            const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.FullName);
            const EmailMatch = selectedEmail.length === 0 || selectedEmail.includes(item.Email);
            const StatusMatch = selectedStatus.length === 0 || selectedStatus.includes(item.Inactive);

            const allSelectedValuesMatch = nameMatch && EmailMatch && StatusMatch;


            if (!allSelectedValuesMatch) {
                return null;
            }


            return nameMatch || EmailMatch || StatusMatch;
        });


        dispatch(setAllRbacUsers(filteredDocuments));
        dispatch(setLoading(false));
        // dispatch(setFilterChipValue("All"));
        dispatch(setInputData(""))
    }
    dispatch(setfilterDrawerOpen(false))
   }
   else {
    dispatch(setLoading(true));
    const data = await new GetHelpService().getHelpData("RBACUsersList", {});;
console.log("areesha")

    if (selectedNames.length === 0 && selectedEmail.length === 0 && selectedStatus.length === 0) {
        dispatch(setAllRbacUsers(data?.data?.value));
        dispatch(setLoading(false));
        // dispatch(setFilterChipValue("All"));
        dispatch(setInputData(""))
    } 
    else {
        const filteredDocuments = data?.data?.value?.filter((item: any) => {
            const nameMatch = selectedNames.length === 0 || selectedNames.includes(item?.FullName);
            const EmailMatch = selectedEmail.length === 0 || selectedEmail.includes(item?.Email);
            const StatusMatch = selectedStatus.length === 0 || selectedStatus.includes(item?.Inactive);

            const allSelectedValuesMatch = nameMatch && EmailMatch && StatusMatch;


            if (!allSelectedValuesMatch) {
                return null;
            }


            return nameMatch || EmailMatch || StatusMatch;
        });

console.log(filteredDocuments,"filteredDocuments")
        dispatch(setAllRbacUsers(filteredDocuments));

        dispatch(setLoading(false));
        // dispatch(setFilterChipValue("All"));
        dispatch(setInputData(""))
    }
    dispatch(setfilterDrawerOpen(false))
   }
    };

    const handleReset = () => {
        form.resetFields();
        setSelectedNames([]);
        setSelectedEmail([]);
        setSelectedStatus([])


        fetchData();
        dispatch(setfilterDrawerOpen(false))
    };
    // const dispatchRbacUserList = useCallback(() => {
    //     fetchData();
    //   }, [dispatch]);
    
    //   React.useEffect(() => {
    //     if (openSuccessModal === "true") {
    //       dispatchRbacUserList();
    //     }
    //   }, [openSuccessModal]);

    React.useEffect(() => {

        fetchData();
    }, [dispatch]);



    return (
        <>

            <Drawer title="Filter" placement="right" onClose={onClose} open={openSuccessModal}>

                <Divider />
                <Form
                    layout="vertical"
                    name="entity-form"
                    form={form}


                >
                    <Row gutter={[16, 16]}>

                        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                            <Form.Item

                                label={<div style={{ fontWeight: '600' }}>Name</div>}

                                name="Name"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "Name")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "Name")}
                                >
                                    {uniqueNames &&
                                        uniqueNames?.map((item: any) => (
                                            <Option
                                                value={item}
                                                key={item}

                                            >
                                                {item}
                                            </Option>
                                        ))}
                                </Select>
                            </Form.Item>

                        </Col>
                        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>

                            <Form.Item

                                label={<div style={{ fontWeight: '600' }}>Email</div>}

                                name="Email"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "Email")}
                                    onDeselect={(value) => handleDeselect(value, "Email")}
                                    mode="multiple"
                                >
                                    {uniqueEmail &&
                                        uniqueEmail?.map((item: any) => (
                                            <Option
                                                value={item}
                                                key={item}
                                            >
                                                {item}
                                            </Option>
                                        ))}
                                </Select>
                            </Form.Item>


                        </Col>
                        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>

<Form.Item

    label={<div style={{ fontWeight: '600' }}>Status</div>}

    name="Status"
>
    <Select
        style={{ width: "100%" }}
        showSearch
        optionFilterProp="children"
        allowClear
        placeholder={"Select"}
        onChange={(value) => handleUserChange(value, "Status")}
        onDeselect={(value) => handleDeselect(value, "Status")}
        mode="multiple"
    >
        {uniqueStatus &&
            uniqueStatus?.map((item: any) => (
                <Option
                    value={item}
                    key={item}
                >
                    {item? "Active":"Inactive"}
                </Option>
            ))}
    </Select>
</Form.Item>


</Col>

                    </Row>
                    <Flex justify="space-between">
                        <CustomButton btnType="submit" btnName={"Apply"} onClickFunc={filter} loading={loading} />
                        <CustomButton btnType="submit" btnName={"Reset"} onClickFunc={handleReset} />
                    </Flex>
                </Form>

            </Drawer>
        </>
    );
};

export default FilterDrawer;





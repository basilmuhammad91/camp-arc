import React, { useCallback, useState } from 'react';
import { Button, Drawer } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { setfilterDrawerOpen } from '../../../../redux/slices/FilterDrawerSlice';
import CustomButton from '../../../../components/shared-components/CustomButton';
import { Flex, Form, Select, Divider, Row, Col } from "antd";
import { setContractTypeData } from '../../../../redux/slices/ContractSlice';
import GetHelpService from '../../../../services/GetHelpService';
import { setLoading } from '../../../../redux/slices/LoadingSlice';
import { setFilterChipValue } from '../../../../redux/slices/FilterSlice';
import { setInputData } from '../../../../redux/slices/SearchFilterSlice';
import { chatList } from '../../../ConversationPage/ConversationPage';


const FilterDrawer: React.FC = () => {
    const [form] = Form.useForm();
    const { Option } = Select;
    const dispatch = useDispatch();
    const loading = useSelector((state: any) => state.loading.loading);
    const [selectedNames, setSelectedNames] = useState<string[]>([]);
    const [selectedCreators, setSelectedCreators] = useState<string[]>([]);
    const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
    const [uniqueNames, setUniqueNames] = useState<string[]>([]);
    const [uniqueCreators, setUniqueCreators] = useState<string[]>([]);
    const [uniqueModifiers, setUniqueModifiers] = useState<string[]>([]);
    const [uniqueStatus, setUniqueStatus] = useState<string[]>([]);
    const openSuccessModal = useSelector(
        (state: any) => state.filterDrawer.filterDrawerOpen
    );



    const onClose = () => {
        dispatch(setfilterDrawerOpen(false))
    };
    const contractTrackingList = useSelector(
        (state: any) => state.contract.contractTrackingList
    );


    const handleUserChange = (value: string | string[], name: string) => {
        const selectedValues = Array.isArray(value) ? value : [value];

        switch (name) {
            case "Name":
                setSelectedNames(selectedValues);
                break;
            case "Vendor":
                setSelectedCreators(selectedValues);
                break;
            case "contractType":
                setSelectedModifiers(selectedValues);
                break;
            case "status":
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
            case "Vendor":
                setSelectedCreators((prevSelectedCreators) =>
                    prevSelectedCreators.filter((item) => item !== value)
                );
                break;
            case "contractType":
                setSelectedModifiers((prevSelectedModifiers) =>
                    prevSelectedModifiers.filter((item) => item !== value)
                );
                break;
            case "status":
                setSelectedStatus((prevSelectedStatus) =>
                    prevSelectedStatus.filter((item) => item !== value)
                );
                break;
            default:
                break;
        }
    };
    const contractTypeData = useSelector(
        (state: any) => state.contract.contractTypeData
    );
    const fetchData = async () => {
        try {
            const response = await new GetHelpService().getHelpData("contractTypeList", {});
            const fetchedData = response?.data?.value || [];
            dispatch(setContractTypeData(fetchedData));
            dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))


            const Name = new Set(fetchedData.map((entity: any) => entity?.title) as string[]);
            setUniqueNames(Array.from(Name));

            const Creator = new Set(fetchedData.map((entity: any) => entity?.createdBy) as string[]);
            setUniqueCreators(Array.from(Creator));

            const Modifier = new Set(fetchedData.map((entity: any) => entity?.modifiedBy) as string[]);
            setUniqueModifiers(Array.from(Modifier));

            const Status = new Set(fetchedData.map((entity: any) => entity?.isActive) as string[]);
            setUniqueStatus(Array.from(Status));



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
        const data = await new GetHelpService().getHelpData("contractTypeList", {});


        if (selectedNames.length === 0 && selectedCreators.length === 0 && selectedModifiers.length === 0 && selectedStatus.length === 0) {
            dispatch(setContractTypeData(ChipsList));
            dispatch(setLoading(false));
            // dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
        } 
        else {
            const filteredDocuments = ChipsList?.filter((item: any) => {
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.title);
                const creatorMatch = selectedCreators.length === 0 || selectedCreators.includes(item.createdBy);
                const modifierMatch = selectedModifiers.length === 0 || selectedModifiers.includes(item.modifiedBy);
                const statusMatch = selectedStatus.length === 0 || selectedStatus.includes(item.isActive);
                const allSelectedValuesMatch = nameMatch && creatorMatch && modifierMatch && statusMatch;


                if (!allSelectedValuesMatch) {
                    return null;
                }


                return nameMatch || creatorMatch || modifierMatch || statusMatch;
            });


            dispatch(setContractTypeData(filteredDocuments));
            dispatch(setLoading(false));
            // dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
        }
        dispatch(setfilterDrawerOpen(false))

    }
    else {
        dispatch(setLoading(true));
        const data = await new GetHelpService().getHelpData("contractTypeList", {});
console.log(data,"data")

        if (selectedNames.length === 0 && selectedCreators.length === 0 && selectedModifiers.length === 0 && selectedStatus.length === 0) {
           console.log(data,"data?.data?.values")
            dispatch(setContractTypeData(data?.data?.value));
            dispatch(setLoading(false));
            // dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
        } 
        else {
            const filteredDocuments = data?.data?.value?.filter((item: any) => {
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.title);
                const creatorMatch = selectedCreators.length === 0 || selectedCreators.includes(item.createdBy);
                const modifierMatch = selectedModifiers.length === 0 || selectedModifiers.includes(item.modifiedBy);
                const statusMatch = selectedStatus.length === 0 || selectedStatus.includes(item?.isActive);
                const allSelectedValuesMatch = nameMatch && creatorMatch && modifierMatch && statusMatch;

               
                if (!allSelectedValuesMatch) {
                    return null;
                }


                return nameMatch || creatorMatch || modifierMatch || statusMatch;
            });


            dispatch(setContractTypeData(filteredDocuments));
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
        setSelectedCreators([]);
        setSelectedModifiers([]);
        setSelectedStatus([]);
        fetchData();
        dispatch(setfilterDrawerOpen(false))
    };
    // const dispatchRbacUserList = useCallback(() => {
    //     fetchData();
    //   }, [dispatch]);
    
    //   React.useEffect(() => {
    //     if (openSuccessModal === "true" ) {
    //       dispatchRbacUserList();
    //     }
    //   }, [openSuccessModal]);

    React.useEffect(() => {

        fetchData();
    }, [dispatch]);



    return (
        <>

            <Drawer title="Filter" placement="right" onClose={onClose} open={openSuccessModal} >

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

                                label={<div style={{ fontWeight: '600' }}>Created</div>}

                                name="Vendor"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "Vendor")}
                                    onDeselect={(value) => handleDeselect(value, "Vendor")}
                                    mode="multiple"
                                >
                                    {uniqueCreators &&
                                        uniqueCreators?.map((item: any) => (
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

                                label={<div style={{ fontWeight: '600' }}>Modified</div>}

                                name="contractType"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "contractType")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "contractType")}
                                >
                                    {uniqueModifiers &&
                                        uniqueModifiers?.map((item: any) => (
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

                                name="status"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "status")}
                                    onDeselect={(value) => handleDeselect(value, "status")}
                                    mode="multiple"
                                >
                                    {uniqueStatus &&
                                        uniqueStatus?.map((item: any) => (
                                            <Option
                                                value={item}
                                                key={item}
                                            >
                                                {item ? "Active" : "Inactive"}
                                            </Option>
                                        ))}
                                </Select>
                            </Form.Item>

                        </Col>
                    </Row>
                    <Flex justify="space-between">
                        <CustomButton btnType="submit" btnName={"Apply"} onClickFunc={filter}  loading={loading} />
                        <CustomButton btnType="submit" btnName={"Reset"} onClickFunc={handleReset} />
                    </Flex>
                </Form>

            </Drawer>
        </>
    );
};

export default FilterDrawer;





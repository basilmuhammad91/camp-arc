import React, { useCallback, useState } from 'react';
import { Button, Drawer } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { setfilterDrawerOpen } from '../../../../redux/slices/FilterDrawerSlice';
import CustomButton from '../../../../components/shared-components/CustomButton';
import { Flex, Form, Select, Divider, Row, Col } from "antd";
import GetHelpService from '../../../../services/GetHelpService';
import { setAllMarketList } from '../../../../redux/slices/MarketSlice';
import { setLoading } from '../../../../redux/slices/LoadingSlice';
import { setInputData } from '../../../../redux/slices/SearchFilterSlice';

const FilterDrawer: React.FC = () => {
    const [form] = Form.useForm();
    const { Option } = Select;
    const dispatch = useDispatch();

    const [selectedNames, setSelectedNames] = useState<string[]>([]);
    const [selectedCreators, setSelectedCreators] = useState<string[]>([]);
    const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);
    const [uniqueNames, setUniqueNames] = useState<string[]>([]);
    const [uniqueCreators, setUniqueCreators] = useState<string[]>([]);
    const [uniqueModifiers, setUniqueModifiers] = useState<string[]>([]);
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
            case "MarketName":
                setSelectedNames(selectedValues);
                break;
            case "CREATOR":
                setSelectedCreators(selectedValues);
                break;
            case "MODIFIER":
                setSelectedModifiers(selectedValues);
                break;

            default:
                break;
        }
    };

    const handleDeselect = (value: string, name: string) => {

        switch (name) {
            case "MarketName":
                setSelectedNames((prevSelectedNames) =>
                    prevSelectedNames.filter((item) => item !== value)
                );
                break;
            case "CREATOR":
                setSelectedCreators((prevSelectedCreators) =>
                    prevSelectedCreators.filter((item) => item !== value)
                );
                break;
            case "MODIFIER":
                setSelectedModifiers((prevSelectedModifiers) =>
                    prevSelectedModifiers.filter((item) => item !== value)
                );
                break;

            default:
                break;
        }
    };

    const fetchData = async () => {
        try {
            const response = await new GetHelpService().getHelpData("marketList", {});
            const fetchedData = response?.data?.value || [];
            dispatch(setAllMarketList(fetchedData));



            const Name = new Set(fetchedData.map((entity: any) => entity.title) as string[]);
            setUniqueNames(Array.from(Name));

            const Creator = new Set(fetchedData.map((entity: any) => entity.createdBy) as string[]);
            setUniqueCreators(Array.from(Creator));

            const Modifier = new Set(fetchedData.map((entity: any) => entity.modifiedBy) as string[]);
            setUniqueModifiers(Array.from(Modifier));

        } catch (error) {
            console.error('Error fetching data:', error);

        }
    }
    const filter = async () => {
        dispatch(setLoading(true));
        const data = await new GetHelpService().getHelpData("marketList", {});


        if (selectedNames.length === 0 && selectedCreators.length === 0 && selectedModifiers.length === 0) {
            dispatch(setAllMarketList(data?.data?.value));
            dispatch(setLoading(false));
            dispatch(setInputData(""))
        } else {
            const filteredDocuments = data?.data?.value.filter((item: any) => {
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.title);
                const creatorMatch = selectedCreators.length === 0 || selectedCreators.includes(item.createdBy);
                const modifierMatch = selectedModifiers.length === 0 || selectedModifiers.includes(item.modifiedBy);

                const allSelectedValuesMatch = nameMatch && creatorMatch && modifierMatch;


                if (!allSelectedValuesMatch) {
                    return null;
                }


                return nameMatch || creatorMatch || modifierMatch;
            });


            dispatch(setAllMarketList(filteredDocuments));
            dispatch(setLoading(false));
            dispatch(setInputData(""))
        }
        dispatch(setfilterDrawerOpen(false))
    };

    const handleReset = () => {
        form.resetFields();
        setSelectedNames([]);
        setSelectedCreators([]);
        setSelectedModifiers([]);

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

                                name="MarketName"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "MarketName")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "MarketName")}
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

                                name="CREATOR"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "CREATOR")}
                                    onDeselect={(value) => handleDeselect(value, "CREATOR")}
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

                                name="MODIFIER"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "MODIFIER")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "MODIFIER")}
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

                    </Row>
                    <Flex justify="space-between">
                        <CustomButton btnType="submit" btnName={"Apply"} onClickFunc={filter} loading={loading}/>
                        <CustomButton btnType="submit" btnName={"Reset"} onClickFunc={handleReset} />
                    </Flex>
                </Form>

            </Drawer>
        </>
    );
};

export default FilterDrawer;





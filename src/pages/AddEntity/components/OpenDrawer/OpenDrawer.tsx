import React, { useCallback, useState } from 'react';
import { Button, Drawer } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { setfilterDrawerOpen } from '../../../../redux/slices/FilterDrawerSlice';
import CustomButton from '../../../../components/shared-components/CustomButton';
import { Flex, Form, Select, Divider, Row, Col } from "antd";
import GetHelpService from '../../../../services/GetHelpService';
import { setAllRegionList } from '../../../../redux/slices/RegionSlice';
import { setMasterList } from '../../../../redux/slices/MasterSlice';
import { setLoading } from '../../../../redux/slices/LoadingSlice';
import { setInputData } from '../../../../redux/slices/SearchFilterSlice';
const FilterDrawer: React.FC = () => {
    const [form] = Form.useForm();
    const { Option } = Select;
    const dispatch = useDispatch();
    const [selectedId, setSelectedId] = useState<string[]>([]);
    const [selectedNames, setSelectedNames] = useState<string[]>([]);
    const [selectedRegion, setSelectedRegion] = useState<string[]>([]);
    const [selectedMarket, setSelectedMarket] = useState<string[]>([]);
    const [uniqueId, setUniqueId] = useState<string[]>([]);
    const [uniqueNames, setUniqueNames] = useState<string[]>([]);
    const [uniqueRegion, setUniqueRegion] = useState<string[]>([]);
    const [uniqueMarket, setUniqueMarket] = useState<string[]>([]);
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
            case "EntityId":
                setSelectedId(selectedValues);
                break;
            case "EntityName":
                setSelectedNames(selectedValues);
                break;
            case "Region":
                setSelectedRegion(selectedValues);
                break;
            case "Market":
                setSelectedMarket(selectedValues);
                break;

            default:
                break;
        }
    };

    const handleDeselect = (value: string, name: string) => {

        switch (name) {

            case "EntityId":
                setSelectedId((prevSelectedId) =>
                    prevSelectedId.filter((item) => item !== value)
                );
                break;
            case "EntityName":
                setSelectedNames((prevSelectedNames) =>
                    prevSelectedNames.filter((item) => item !== value)
                );
                break;
            case "Region":
                setSelectedRegion((prevSelectedRegion) =>
                    prevSelectedRegion.filter((item) => item !== value)
                );
                break;
            case "Market":
                setSelectedMarket((prevSelectedMarket) =>
                prevSelectedMarket.filter((item) => item !== value)
                );
                break;

            default:
                break;
        }
    };

    const fetchData = async () => {
        try {
            const response = await new GetHelpService().getHelpData("entityMasterList", {});
            console.log(response?.data?.value,"response?.data?.value")
            const fetchedData = response?.data?.value || [];
            dispatch(setMasterList(fetchedData));

            const EntityId = new Set(fetchedData.map((entity: any) => entity?.entityID) as string[]);
            setUniqueId(Array.from(EntityId));
            
            const Name = new Set(fetchedData.map((entity: any) => entity?.entityName) as string[]);
            setUniqueNames(Array.from(Name));

            const Region = new Set(fetchedData.map((entity: any) => entity?.region) as string[]);
            setUniqueRegion(Array.from(Region));

            const Market = new Set(fetchedData.map((entity: any) => entity?.market) as string[]);
            setUniqueMarket(Array.from(Market));

        } catch (error) {
            console.error('Error fetching data:', error);

        }
    }
    const filter = async () => {
        dispatch(setLoading(true));
        const data = await new GetHelpService().getHelpData("entityMasterList", {});;


        if (selectedId.length===0 &&   selectedNames.length === 0 && selectedRegion.length === 0 && selectedMarket.length === 0) {
            dispatch(setMasterList(data?.data?.value));
            dispatch(setLoading(false));
            dispatch(setInputData(""))
        } else {
            const filteredDocuments = data?.data?.value.filter((item: any) => {
                const IdMatch = selectedId.length === 0 || selectedId.includes(item.entityID);
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.entityName);
                const regionMatch = selectedRegion.length === 0 || selectedRegion.includes(item.region);
                const marketMatch = selectedMarket.length === 0 || selectedMarket.includes(item.market);

                const allSelectedValuesMatch =IdMatch && nameMatch && regionMatch && marketMatch;


                if (!allSelectedValuesMatch) {
                    return null;
                }


                return IdMatch || nameMatch || regionMatch || marketMatch;
            });


            dispatch(setMasterList(filteredDocuments));
            dispatch(setLoading(false));
            dispatch(setInputData(""))
        }
        dispatch(setfilterDrawerOpen(false))
    };

    const handleReset = () => {
        form.resetFields();
        setSelectedId([]);
        setSelectedNames([]);
        setSelectedRegion([]);
        setSelectedMarket([]);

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

            <Drawer title="Filter" placement="right" onClose={onClose} open={openSuccessModal}>

                <Divider />
                <Form
                    layout="vertical"
                    name="entityFilter"
                    form={form}


                >
                    <Row gutter={[16, 16]}>
                    <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>

<Form.Item

    label={<div style={{ fontWeight: '600' }}>Entity Id</div>}

    name="EntityId"
>
    <Select
        style={{ width: "100%" }}
        showSearch
        optionFilterProp="children"
        allowClear
        placeholder={"Select"}
        onChange={(value) => handleUserChange(value, "EntityId")}
        onDeselect={(value) => handleDeselect(value, "EntityId")}
        mode="multiple"
    >
        {uniqueId &&
            uniqueId?.map((item: any) => (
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

    label={<div style={{ fontWeight: '600' }}>Entity Name</div>}

    name="EntityName"
>
    <Select
        style={{ width: "100%" }}
        showSearch
        optionFilterProp="children"
        allowClear
        placeholder={"Select"}
        onChange={(value) => handleUserChange(value, "EntityName")}
        mode="multiple"
        onDeselect={(value) => handleDeselect(value, "EntityName")}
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

                                label={<div style={{ fontWeight: '600' }}>Region</div>}

                                name="Region"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "Region")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "Region")}
                                >
                                    {uniqueRegion &&
                                        uniqueRegion?.map((item: any) => (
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

                                label={<div style={{ fontWeight: '600' }}>Market</div>}

                                name="Market"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "Market")}
                                    onDeselect={(value) => handleDeselect(value, "Market")}
                                    mode="multiple"
                                >
                                    {uniqueMarket &&
                                        uniqueMarket?.map((item: any) => (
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
                        <CustomButton btnType="submit" btnName={"Apply"} onClickFunc={filter}  loading={loading}/>
                        <CustomButton btnType="submit" btnName={"Reset"} onClickFunc={handleReset} />
                    </Flex>
                </Form>

            </Drawer>
        </>
    );
};

export default FilterDrawer;





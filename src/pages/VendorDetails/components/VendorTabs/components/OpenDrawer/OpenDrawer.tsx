import React, { useCallback, useState } from 'react';
import { Button, Drawer } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { Flex, Form, Select, Divider, Row, Col } from "antd";
import { setfilterDrawerOpen } from '../../../../../../redux/slices/FilterDrawerSlice';
import CustomButton from '../../../../../../components/shared-components/CustomButton';
import VendorService from '../../../../../../services/VendorService';
import { useParams } from 'react-router-dom';
import { setVendorSingleRecord, setvendorContractsById } from '../../../../../../redux/slices/VenodrSlice';
import GetHelpService from '../../../../../../services/GetHelpService';
import { setLoading } from '../../../../../../redux/slices/LoadingSlice';
const FilterDrawer: React.FC = () => {
    const [form] = Form.useForm();
    const { Option } = Select;
    const param = useParams()
    const id=param.id
    const dispatch = useDispatch();

    const [selectedNames, setSelectedNames] = useState<string[]>([]);
    const [selectedId, setSelectedId] = useState<string[]>([]);
    const [selectedContract, setSelectedContract] = useState<string[]>([]);
    const [uniqueNames, setUniqueNames] = useState<string[]>([]);
    const [uniqueId, setUniqueId] = useState<string[]>([]);
    const [uniqueContract, setUniqueContract] = useState<string[]>([]);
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
            case "Id":
                setSelectedId(selectedValues);
                break;
            case "Contract":
                setSelectedContract(selectedValues);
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
            case "Id":
                setSelectedId((prevSelectedId) =>
                    prevSelectedId.filter((item) => item !== value)
                );
                break;
            case "Contract":
                setSelectedContract((prevSelectedContract) =>
                    prevSelectedContract.filter((item) => item !== value)
                );
                break;

            default:
                break;
        }
    };

    const fetchData = async () => {
        try {
            const data = await new GetHelpService().getHelpData("contractByVendorID", {"vendorid":id});
            const fetchedData = data?.data?.value || [];
            dispatch(setvendorContractsById(fetchedData))



            const Name = new Set(fetchedData.map((entity: any) => entity?.EntityName) as string[]);
            setUniqueNames(Array.from(Name));

            const Id = new Set(fetchedData.map((entity: any) => entity?.EntityId) as string[]);
            setUniqueId(Array.from(Id));

            const Modifier = new Set(fetchedData.map((entity: any) => entity?.ContractTypeName) as string[]);
            setUniqueContract(Array.from(Modifier));

        } catch (error) {
            console.error('Error fetching data:', error);

        }
    }
    const filter = async () => {
        dispatch(setLoading(true));
        const data = await new GetHelpService().getHelpData("contractByVendorID", {"vendorid":id});


        if (selectedNames.length === 0 && setSelectedId.length === 0 && selectedContract.length === 0) {
            dispatch(setvendorContractsById(data?.data?.value));
            dispatch(setLoading(false));

        } else {
            const filteredDocuments = data?.data?.value.filter((item: any) => {
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item?.EntityName);
                const IdMatch = selectedId.length === 0 || selectedId.includes(item?.EntityId);
                const ContractMatch = selectedContract.length === 0 || selectedContract.includes(item?.ContractTypeName);

                const allSelectedValuesMatch = nameMatch && IdMatch && ContractMatch;


                if (!allSelectedValuesMatch) {
                    return null;
                }


                return nameMatch || IdMatch || ContractMatch;
            });


            dispatch(setvendorContractsById(filteredDocuments));
            dispatch(setLoading(false));
        }
        dispatch(setfilterDrawerOpen(false))
    };

    const handleReset = () => {
        form.resetFields();
        setSelectedNames([]);
        setSelectedId([]);
        setSelectedContract([]);

        fetchData();
        dispatch(setfilterDrawerOpen(false))
    };
    // const dispatchRbacUserList = useCallback(() => {
    //     fetchData();
    //   }, [dispatch]);
    
    //   React.useEffect(() => {
    //     if (openSuccessModal) {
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

                                label={<div style={{ fontWeight: '600' }}>Entity Id</div>}

                                name="Id"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "Id")}
                                    onDeselect={(value) => handleDeselect(value, "Id")}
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

                                label={<div style={{ fontWeight: '600' }}>Contract Type</div>}

                                name="Contract"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "Contract")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "Contract")}
                                >
                                    {uniqueContract &&
                                        uniqueContract?.map((item: any) => (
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





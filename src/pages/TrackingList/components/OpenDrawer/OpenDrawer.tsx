import React, { useCallback, useState } from 'react';
import { Button, Drawer } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { setfilterDrawerOpen } from '../../../../redux/slices/FilterDrawerSlice';
import CustomButton from '../../../../components/shared-components/CustomButton';
import { Flex, Form, Select, Divider, Row, Col } from "antd";
import GetHelpService from '../../../../services/GetHelpService';
import { setAllRegionList } from '../../../../redux/slices/RegionSlice';
import { setContractTrackingList } from '../../../../redux/slices/ContractSlice';
import { setLoading } from '../../../../redux/slices/LoadingSlice';
import { setFilterChipValue } from '../../../../redux/slices/FilterSlice';
import { setInputData } from '../../../../redux/slices/SearchFilterSlice';

const FilterDrawer: React.FC = () => {
    const [form] = Form.useForm();
    const { Option } = Select;
    const dispatch = useDispatch();

    const [selectedNames, setSelectedNames] = useState<string[]>([]);
    const [selectedId, setSelectedId] = useState<string[]>([]);
    const [selectedVendor, setSelectedVendor] = useState<string[]>([]);
    const [selectedContract, setSelectedContract] = useState<string[]>([]);
    const [selectedCreated, setSelectedCreated] = useState<string[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<string[]>([]);

    const [uniqueNames, setUniqueNames] = useState<string[]>([]);
    const [uniqueId, setUniqueId] = useState<string[]>([]);
    const [uniqueVendor, setUniqueVendor] = useState<string[]>([]);
    const [uniqueContract, setUniqueContract] = useState<string[]>([]);
    const [uniqueCreated, setUniqueCreated] = useState<string[]>([]);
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
            case "EntityId":
                setSelectedId(selectedValues);
                break;
            case "Vendor":
                setSelectedVendor(selectedValues);
                break;
            case "ContractType":
                setSelectedContract(selectedValues);
                break;
            case "CreatedBy":
                setSelectedCreated(selectedValues);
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
            case "EntityId":
                setSelectedId((prevSelectedId) =>
                    prevSelectedId.filter((item) => item !== value)
                );
                break;
            case "Vendor":
                setSelectedVendor((prevSelectedVendor) =>
                    prevSelectedVendor.filter((item) => item !== value)
                );
                break;
            case "ContractType":
                setSelectedContract((prevSelectedContract) =>
                    prevSelectedContract.filter((item) => item !== value)
                );
                break;
            case "CreatedBy":
                setSelectedCreated((prevSelectedCreated) =>
                    prevSelectedCreated.filter((item) => item !== value)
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
            const response = await new GetHelpService().getHelpData("contractList", {});
            const fetchedData = response?.data?.value || [];
            console.log(fetchedData, "aa")
            dispatch(setContractTrackingList(fetchedData));
            dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
            const Name = new Set(fetchedData.map((entity: any) => entity.entityName) as string[]);
            setUniqueNames(Array.from(Name));
            const EntityId = new Set(fetchedData.map((entity: any) => entity.entityID) as string[]);
            setUniqueId(Array.from(EntityId));
            const EntityVendor = new Set(fetchedData.map((entity: any) => entity.vendorName) as string[]);
            setUniqueVendor(Array.from(EntityVendor));
            const Contract = new Set(fetchedData.map((entity: any) => entity.contractType) as string[]);
            setUniqueContract(Array.from(Contract));
            const CreatedBy = new Set(fetchedData.map((entity: any) => entity.createdBy) as string[]);
            setUniqueCreated(Array.from(CreatedBy));
            const Status = new Set(fetchedData.map((entity: any) => entity.statusName) as string[]);
            setUniqueStatus(Array.from(Status));

        } catch (error) {
            console.error('Error fetching data:', error);

        }
    }
    const ChipsList = useSelector(
    (state: any) => state.FilterChips.filterChipsData
  );
 
    const filter = async () => {
if(ChipsList.length > 0)
{
    dispatch(setLoading(true));
        // const data = await new GetHelpService().getHelpData("contractList", {});
        // console.log(data?.data?.value, "data?.data?.value")
        if (selectedNames.length === 0 && selectedId.length === 0 && selectedVendor.length === 0 && selectedContract.length === 0 &&
            selectedCreated.length === 0 && selectedStatus.length === 0) {
            dispatch(setContractTrackingList(ChipsList));
        //   console.log(ChipsList,"ChipsListmmmm")
            dispatch(setLoading(false));
            // dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
          
        } 
        else {
            const filteredDocuments = ChipsList.filter((item: any) => {
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.entityName);
                const IdMatch = selectedId.length === 0 || selectedId.includes(item.entityID);
                const Vendor = selectedVendor.length === 0 || selectedVendor.includes(item.vendorName);
                const Contract = selectedContract.length === 0 || selectedContract.includes(item.contractType);
                const Created = selectedCreated.length === 0 || selectedCreated.includes(item.createdBy);
                const statusMatch = selectedStatus.length === 0 || selectedStatus.includes(item.statusName);

                const allSelectedValuesMatch = nameMatch && IdMatch && Vendor && Contract && Created && statusMatch;
                console.log(Created,"Created")

                if (!allSelectedValuesMatch) {
                    return null;
                }


                return nameMatch || IdMatch || Vendor || Contract || Created || statusMatch;
            });
            dispatch(setContractTrackingList(filteredDocuments));
           
            dispatch(setLoading(false)); 
            // dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))

        
}
dispatch(setfilterDrawerOpen(false))

}
else{

        dispatch(setLoading(true));
        const data = await new GetHelpService().getHelpData("contractList", {});
        console.log(data?.data?.value, "data?.data?.value")

        if (selectedNames.length === 0 && selectedId.length === 0 && selectedVendor.length === 0 && selectedContract.length === 0 &&
            selectedCreated.length === 0 && selectedStatus.length === 0) {
            dispatch(setContractTrackingList(data?.data?.value));
            dispatch(setLoading(false));
            // dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
        }
         else {
            const filteredDocuments = data?.data?.value.filter((item: any) => {
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.entityName);
                const IdMatch = selectedId.length === 0 || selectedId.includes(item.entityID);
                const Vendor = selectedVendor.length === 0 || selectedVendor.includes(item.vendorName);
                const Contract = selectedContract.length === 0 || selectedContract.includes(item.contractType);
                const Created = selectedCreated.length === 0 || selectedCreated.includes(item.createdBy);
                const statusMatch = selectedStatus.length === 0 || selectedStatus.includes(item.statusName);
console.log(Created,"Created")
                const allSelectedValuesMatch = nameMatch && IdMatch && Vendor && Contract && Created && statusMatch;


                if (!allSelectedValuesMatch) {
                    return null;
                }


                return nameMatch || IdMatch || Vendor || Contract || Created || statusMatch;
            });
            dispatch(setContractTrackingList(filteredDocuments));
            dispatch(setLoading(false));
            //  dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
        }
        
        dispatch(setfilterDrawerOpen(false))
        
      
    }
  
    };

    const handleReset = () => {
        form.resetFields();
        setSelectedNames([]);
        setSelectedId([]);
        setSelectedVendor([]);
        setSelectedContract([]);
        setSelectedCreated([]);
        setSelectedStatus([]);
        dispatch(setfilterDrawerOpen(false))
        fetchData();
    };
    // const dispatchRbacUserList = useCallback(() => {
    //     fetchData();
    //   }, [dispatch]);
    
    //   React.useEffect(() => {
    //     if (openSuccessModal === "true") {
    //       dispatchRbacUserList();
    //     }
    //   }, [openSuccessModal]);
    // React.useEffect(() => {
    //    dispatch(setFilterChipValue("All"));
    // }, [handleReset])
    
    React.useEffect(() => {

        fetchData();
    }, [dispatch]);
    return (
        <div>

            <Drawer title="Filter" placement="right" onClose={onClose} open={openSuccessModal} >

                <Divider />
                <Form
                    layout="vertical"
                    name="entity-form"
                    form={form}>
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

                                label={<div style={{ fontWeight: '600' }}>Vendor</div>}

                                name="Vendor"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "Vendor")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "Vendor")}
                                >
                                    {uniqueVendor &&
                                        uniqueVendor?.map((item: any) => (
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

                                name="ContractType"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "ContractType")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "ContractType")}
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
                        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                            <Form.Item

                                label={<div style={{ fontWeight: '600' }}>Created By</div>}

                                name="CreatedBy"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "CreatedBy")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "CreatedBy")}
                                >
                                    {uniqueCreated &&
                                        uniqueCreated?.map((item: any) => (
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
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "Status")}
                                >
                                    {uniqueStatus &&
                                        uniqueStatus?.map((item: any) => (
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
        </div>
    );
};

export default FilterDrawer;





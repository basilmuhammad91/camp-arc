import React, { useCallback, useState } from 'react';
import { Button, Drawer } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { setfilterDrawerOpen } from '../../../../redux/slices/FilterDrawerSlice';
import CustomButton from '../../../../components/shared-components/CustomButton';
import { Flex, Form, Select, Divider, Row, Col } from "antd";
import GetHelpService from '../../../../services/GetHelpService';
import { setAllRegionList } from '../../../../redux/slices/RegionSlice';
import { setVendorsData } from '../../../../redux/slices/VenodrSlice';
import { setLoading } from '../../../../redux/slices/LoadingSlice';
import { chatList } from '../../../ConversationPage/ConversationPage';
import { setFilterChipValue } from '../../../../redux/slices/FilterSlice';
import { setInputData } from '../../../../redux/slices/SearchFilterSlice';

const FilterDrawer: React.FC = () => {
    const [form] = Form.useForm();
    const { Option } = Select;
    const dispatch = useDispatch();

    const [selectedNames, setSelectedNames] = useState<string[]>([]);
    const [selectedCity, setSelectedCity] = useState<string[]>([]);
  
    const [uniqueNames, setUniqueNames] = useState<string[]>([]);
    const [uniqueCity, setUniqueCity] = useState<string[]>([]);
   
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
            case "RegionName":
                setSelectedNames(selectedValues);
                break;
            case "City":
                setSelectedCity(selectedValues);
                break;
           

            default:
                break;
        }
    };

    const handleDeselect = (value: string, name: string) => {

        switch (name) {
            case "RegionName":
                setSelectedNames((prevSelectedNames) =>
                    prevSelectedNames.filter((item) => item !== value)
                );
                break;
            case "City":
                setSelectedCity((prevSelectedCity) =>
                prevSelectedCity.filter((item) => item !== value)
                );
                break;
           

            default:
                break;
        }
    };

    const fetchData = async () => {
        try {
            const response =await new GetHelpService().getHelpData("vendorList", {});
           
            const fetchedData = response?.data?.value || [];
            dispatch(setVendorsData(fetchedData));

            dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
            console.log(fetchedData,"fetchedData")
            const Name = new Set(fetchedData.map((entity: any) => entity.name) as string[]);
            setUniqueNames(Array.from(Name));

            const City = new Set(fetchedData.map((entity: any) => entity.city) as string[]);
            setUniqueCity(Array.from(City));

          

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
        

console.log(selectedCity,"selectedCity",selectedCity,"selectedCity")
        if (selectedNames.length === 0 && selectedCity.length === 0 ) {
            dispatch(setVendorsData(ChipsList));
           
            dispatch(setLoading(false));
            // dispatch(setFilterChipValue("All"));
          
            dispatch(setInputData(""))
        } 

        else {
            const filteredDocuments = ChipsList.filter((item: any) => {
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.name);
                const CityMatch = selectedCity.length === 0 || selectedCity.includes(item.city);
           

                const allSelectedValuesMatch = nameMatch && CityMatch ;


                if (!allSelectedValuesMatch) {
                    return null;
                }


                return nameMatch || CityMatch ;
            });


            dispatch(setVendorsData(filteredDocuments));
            // dispatch(setFilterChipValue("All"));
            dispatch(setLoading(false));
            // dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
        }

        dispatch(setfilterDrawerOpen(false))
       }

       else{
        dispatch(setLoading(true));
        const data = await new GetHelpService().getHelpData("vendorList", {});


        if (selectedNames.length === 0 && selectedCity.length === 0 ) {
            dispatch(setVendorsData(data?.data?.value));
            dispatch(setLoading(false));
            // dispatch(setFilterChipValue("All"));
            dispatch(setInputData(""))
        } else {
            const filteredDocuments = data?.data?.value.filter((item: any) => {
                const nameMatch = selectedNames.length === 0 || selectedNames.includes(item.name);
                const CityMatch = selectedCity.length === 0 || selectedCity.includes(item.city);
           

                const allSelectedValuesMatch = nameMatch && CityMatch ;


                if (!allSelectedValuesMatch) {
                    return null;
                }


                return nameMatch || CityMatch ;
            });


            dispatch(setVendorsData(filteredDocuments));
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
        setSelectedCity([]);
      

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

                                name="RegionName"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "RegionName")}
                                    mode="multiple"
                                    onDeselect={(value) => handleDeselect(value, "RegionName")}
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

                                label={<div style={{ fontWeight: '600' }}>City</div>}

                                name="City"
                            >
                                <Select
                                    style={{ width: "100%" }}
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder={"Select"}
                                    onChange={(value) => handleUserChange(value, "City")}
                                    onDeselect={(value) => handleDeselect(value, "City")}
                                    mode="multiple"
                                >
                                    {uniqueCity &&
                                       uniqueCity ?.map((item: any) => (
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





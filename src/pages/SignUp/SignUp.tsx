import React, { useEffect } from "react";
import "./SignUp.css";
import { Col, Divider, Form, Result, Row, Space } from "antd";
import InputFieldWidget from "../../components/shared-components/InputFieldWidget";
import { FaAngleRight } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import { RiOrganizationChart } from "react-icons/ri";
import { MdOutlineEmail } from "react-icons/md";
import companyLogo from "../../assets/images/BmrCamp.svg";
import screenImg from "../../assets/images/loginImage.png";
import CustomButton from "../../components/shared-components/CustomButton";
import {
  emailSvg,
  lockSvg,
  microsoftSvg,
  organizationSvg,
  userSvg,
} from "../../utils/SvgUtils";
import { Link, useNavigate } from "react-router-dom";
import { signUpRules } from "../../utils/ValidationUtils";
import { useDispatch } from "react-redux";
import { setLoading } from "../../redux/slices/LoadingSlice";
import UserService from "../../services/UserService";
import { useSelector } from "react-redux";
import CheckAuth from "../../auth/CheckAuth";
import LoadingWidget from "../../components/shared-components/LoadingWidget";
import { azureLoginUrl } from "../../authConfig";

const continueBtnStyle = {
  width: "100%",
  fontSize: "12px",
  display: "flex",
  justifyContent: "center",
  border: "unset",
};
const otherServiceBtnStyle = {
  width: "100%",
  fontSize: "12px",
  display: "flex",
  justifyContent: "center",
  border: "unset",
  boxShadow:
    "0px 1.81px 3.62px 0px rgba(0, 0, 0, 0.12), 0px 0px 3.62px 0px rgba(0, 0, 0, 0.12)",
  color: "var(--textColor)",
};
const inputStyle = {
  fontSize: "14px",
};

const SignUp = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userCreated, setUserCreated] = React.useState<boolean>(false);
  const loading = useSelector((state: any) => state.loading.loading);

  // -----Add API Call----
  const createUser = async (body: any) => {
    dispatch(setLoading(true));
    const data = await new UserService().addRbacUser(body);
    if (data?.status === 201) {
      setUserCreated(true);
      dispatch(setLoading(false));
      form.resetFields();
    } else {
      dispatch(setLoading(false));
      setUserCreated(false);
    }
  };

  const onClickSignUp = (values: any) => {
    values["Inactive"] = true;
    console.debug("SignUp values====", values);
    values["RBAC_Users_Groups"] = [
      {
        ID: 0,
        UserId: 0,
        GroupId: 1,
        CreatedBy: null,
        CreatedDate: null,
        ModifiedBy: null,
        ModifiedDate: null,
        IsDeleted: null,
      },
    ];
    createUser(values);
  };

  useEffect(() => {
    // debugger;
    if (localStorage.getItem("token")) {
      navigate("/");
    }
  }, []);

  return (
    <div className="signUpMainDiv">
      {CheckAuth() === false ? (
        <Row justify="center">
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <div className="signUpMainContentDiv">
              <div className="signUpFormMainDiv">
                <div className="signUpLogoNav centerSpaceBetween">
                  <div className="singUpLogo">
                    <img
                      src={companyLogo}
                      alt="company logo"
                      height="100%"
                      width="100%"
                    />
                  </div>
                  <div
                  className="signUpSubHeading"
                  style={{ marginRight: "1rem" }}
                >
                  Already have a account?{" "}
                  <Link to={azureLoginUrl}><span className="singUpUrl"><b><u>Log in</u></b></span></Link>
                </div>
                </div>
                {!userCreated ? (
                  <>
                    <Form
                      layout="vertical"
                      name="signup-form"
                      onFinish={onClickSignUp}
                      form={form}
                    >
                      <div>
                        {/* <br /> */}
                        <div className="signUpPageHeading">Welocme to CAMP</div>
                        <br />
                        <div className="signUpSubHeading">
                          Signup with your email and password
                        </div>
                        <br />
                        <Space size={16} direction="vertical">
                        <Row gutter={[16, 16]} justify="center">
                          <Col xs={22} sm={22} md={10} lg={10} xl={10} xxl={10}>
                            <InputFieldWidget
                              name="FirstName"
                              placeholder="First Name"
                              prefix={userSvg}
                              size="large"
                              customStyle={inputStyle}
                              validationRules={signUpRules.firstName}
                            />
                          </Col>
                          <Col xs={22} sm={22} md={10} lg={10} xl={10} xxl={10}>
                            <InputFieldWidget
                              name="LastName"
                              placeholder="Last Name"
                              prefix={userSvg}
                              size="large"
                              customStyle={inputStyle}
                              validationRules={signUpRules.lastName}
                            />
                          </Col>
                        </Row>
                        <Row gutter={[16, 16]} justify="center">
                          <Col xs={22} sm={22} md={20} lg={20} xl={20} xxl={20}>
                            <InputFieldWidget
                              name="Email"
                              placeholder="me@company.com"
                              prefix={emailSvg}
                              size="large"
                              customStyle={inputStyle}
                              validationRules={signUpRules.email}
                            />
                          </Col>
                          <Col xs={22} sm={22} md={20} lg={20} xl={20} xxl={20}>
                            <CustomButton
                              btnName="CONTINUE"
                              afterIcon={<FaAngleRight size={16} />}
                              customStyle={continueBtnStyle}
                              btnType="submit"
                              loading={loading}
                            />
                          </Col>
                          {/* <Col xs={22} sm={22} md={20} lg={16} xl={16} xxl={16}>
                      <Divider className="singUpDivider">
                        or continue with
                      </Divider>
                    </Col>
                    <Col xs={22} sm={22} md={20} lg={16} xl={16} xxl={16}>
                      <CustomButton
                        btnName="Continue with Microsoft"
                        icon={microsoftSvg}
                        customStyle={otherServiceBtnStyle}
                        outlineBtn={true}
                      />
                    </Col> */}
                        </Row>
                        </Space>
                      </div>
                    </Form>
                    <br />
                    <div
                      className="singUpDivider"
                      style={{ padding: "0 10px" }}
                    >
                      By proceeding, you agree to our{" "}
                      <span className="singUpUrl">Terms of Service</span> and{" "}
                      <span className="singUpUrl">Privacy Policy</span>
                    </div>
                    <br />
                  </>
                ) : (
                  <Row>
                    <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                      <Result
                        status="success"
                        title="Thank You For Sign Up!"
                        subTitle="Please check your email inbox for the invitation."
                      />
                    </Col>
                  </Row>
                )}
                <div className="centerSpaceBetween singUpFooter">
                  <span>© 2024 Al Rafay Consulting, LLC</span>
                  {/* <span>Don’t remember your password?</span> */}
                </div>
                <br />
              </div>
            </div>
          </Col>
          <Col
            xs={24}
            sm={24}
            md={12}
            lg={12}
            xl={12}
            xxl={12}
            className="signUpCol2"
          >
            <div className="signUpScreenImageDiv">
              <img src={screenImg} alt="signup" height="100%" width="100%" />
            </div>
          </Col>
        </Row>
      ) : (
        <LoadingWidget />
      )}
    </div>
  );
};

export default SignUp;

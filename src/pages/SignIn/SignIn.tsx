import React from "react";
import "../SignUp/SignUp.css";
import { Col, Divider, Form, Row } from "antd";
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
import { useAppDispatch } from "../../utils/ReduxUtils";
import { setLoginState } from "../../redux/slices/LoginSignupSlice";
import { signInRules } from "../../utils/ValidationUtils";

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

const SignIn = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const onClickLogin = (values: any) => {
    // console.debug("SignUp values====", values);
    console.log("SignUp valuesone====", values);
    localStorage.setItem("values", values);
    dispatch(setLoginState(true));
    navigate("/");
  };

  return (
    <div className="signUpMainDiv">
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
                  <Link to="/sign_up">
                    <span className="singUpUrl">
                      <b>Sign up</b>
                    </span>
                  </Link>
                </div>
              </div>

              <Form
                layout="vertical"
                name="signup-form"
                onFinish={onClickLogin}
                form={form}
              >
                <div>
                  {/* <br /> */}
                  <div className="signUpPageHeading">Welocme to CAMP</div>
                  <br />
                  <div className="signUpSubHeading">
                    Log in with your email and password
                  </div>
                  <br />
                  <Row gutter={[16, 16]} justify="center">
                    <Col xs={22} sm={22} md={20} lg={16} xl={16} xxl={16}>
                      <InputFieldWidget
                        name="email"
                        placeholder="me@company.com"
                        prefix={emailSvg}
                        size="large"
                        customStyle={inputStyle}
                        validationRules={signInRules.email}
                      />
                    </Col>
                    <Col xs={22} sm={22} md={20} lg={16} xl={16} xxl={16}>
                      <InputFieldWidget
                        name="password"
                        placeholder="Password"
                        prefix={lockSvg}
                        size="large"
                        customStyle={inputStyle}
                        passwordField={true}
                        validationRules={signInRules.password}
                      />
                    </Col>
                    <Col xs={22} sm={22} md={20} lg={16} xl={16} xxl={16}>
                      <CustomButton
                        btnName="CONTINUE"
                        afterIcon={<FaAngleRight size={16} />}
                        customStyle={continueBtnStyle}
                        btnType="submit"
                      />
                    </Col>
                    <Col xs={22} sm={22} md={20} lg={16} xl={16} xxl={16}>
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
                    </Col>
                  </Row>
                </div>
              </Form>
              <br />
              <div className="singUpDivider" style={{ padding: "0 10px" }}>
                By proceeding, you agree to our{" "}
                <span className="singUpUrl">Terms of Service</span> and{" "}
                <span className="singUpUrl">Privacy Policy</span>
              </div>
              <br />
              <div className="centerSpaceBetween singUpFooter">
                <span>© 2024 Al Rafay Consulting, LLC</span>
                <span>Don’t remember your password?</span>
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
    </div>
  );
};

export default SignIn;

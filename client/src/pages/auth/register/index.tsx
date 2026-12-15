
import { Form, Input, Button, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useRegister } from "../../../hook/useRegister";
import './index.scss'

const Register = () => {
    const { mutate } = useRegister();
    const navigate = useNavigate();
    return (
        <div className="register">

            <div className="register__header">
                <h2>Create Account</h2>
                <p>
                    Create your account to get started with AuthLab.
                </p>
            </div>

            <Form
                layout="vertical"
                className="register__form"
                onFinish={(values) => {
                    const { confirmPassword, ...payload } = values;

                    mutate(payload, {
                        onSuccess: () => {
                            message.success('Registration successful!');
                            navigate('/login');
                        },
                        onError: () => {
                            message.error('Registration failed!');
                        },
                    });
                }}
            >

                <Form.Item
                    label="Full Name"
                    name="fullName"
                >
                    <Input placeholder="Enter your full name" />
                </Form.Item>

                <Form.Item
                    label="Email Address"
                    name="email"
                >
                    <Input
                        type="email"
                        placeholder="Enter your email"
                    />
                </Form.Item>

                <Form.Item
                    label="Password"
                    name="password"
                >
                    <Input.Password
                        placeholder="Create a password"
                    />
                </Form.Item>

                <Form.Item
                    label="Confirm Password"
                    name="confirmPassword"
                >
                    <Input.Password
                        placeholder="Confirm your password"
                    />
                </Form.Item>

                <Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        block
                    >
                        Create Account
                    </Button>
                </Form.Item>

            </Form>

            <div className="register__footer">
                <span>Already have an account?</span>
                <Link to="/login"> Sign in</Link>
            </div>

        </div>
    );
};

export default Register;

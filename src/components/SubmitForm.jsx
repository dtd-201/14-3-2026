import { Button, Checkbox, Form, Input, message } from "antd";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
const SubmitForm = () => {
  const navigate = useNavigate();
  const onFinish = async (values) => {
    try {
        const res = await api.post("/user/login", values);
        const token = res.data.accessToken;
        console.log(res);
        localStorage.setItem("accessToken", token);
        navigate("/user");
    } catch (error) {
        message.error("dang nhap that bai");
    }
    
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };
  return (
    <Form
      name="basic"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, message: "Please input your email!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[{ required: true, message: "Please input your password!" }]}
      >
        <Input.Password />
      </Form.Item>

      <Form.Item name="remember" valuePropName="checked" label={null}>
        <Checkbox>Remember me</Checkbox>
      </Form.Item>

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};

export default SubmitForm;

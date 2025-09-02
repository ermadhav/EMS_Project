import React from "react";
import { useForm } from "react-hook-form";
import { Form, Button } from "react-bootstrap";
import { message } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const FormGroup = (props) => {
  const {
    id,
    type,
    label,
    placeholder,
    register,
    errors,
    required,
    pattern,
    message: errorMessage,
  } = props;

  return (
    <Form.Group className="mb-3" controlId={id}>
      {id === "superuser" ? (
        <Form.Check type={type} label="Admin rights?" {...register(id)} />
      ) : (
        <>
          <Form.Label className="fw-bold">{label}</Form.Label>
          <Form.Control
            type={type}
            placeholder={placeholder}
            {...register(id, {
              ...(required && { required: "This field is required" }),
              ...(pattern && {
                pattern: { value: pattern, message: errorMessage },
              }),
            })}
          />
        </>
      )}
      {errors?.message && (
        <Form.Text className="text-danger">{errors.message}</Form.Text>
      )}
    </Form.Group>
  );
};

const NewUser = () => {
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const formData = {
        email: data.email,
        password: data.password,
        joiningDate: data.joinDate,
        position: data.position,
        name: data.name,
        aadhar: data.aadharNo,
        panNo: data.panNo,
        isSuperUser: data.superuser || false,
        address: data.address,
        dateOfBirth: data.dateOfBirth,
        githubId: data.githubId,
        linkedIn: data.linkedIn,
        phone: data.tel,
      };

      const response = await axios.post(
        "https://employee-management-system-ujnj.onrender.com/api/users/signup",
        formData
      );

      message.success(response.data.message || "Signup successful!");
      navigate("/"); 
    } catch (error) {
      console.error(error);
      message.error(error.response?.data?.message || "Signup failed");
      navigate("/"); 
    }
  };

  return (
    <div className="mt-4">
      <h2 className="text-center profile-detail-heading">Add new employee</h2>
      <div className="d-flex justify-content-center my-4">
        <Form onSubmit={handleSubmit(onSubmit)} className="px-5 py-4">
          <div className="row">
            <div className="col-6">
              <FormGroup
                register={register}
                errors={errors.name}
                type="text"
                placeholder="Enter your name"
                label="Full Name"
                id="name"
                // required
              />
              <FormGroup
                register={register}
                errors={errors.email}
                type="email"
                placeholder="abc@gmail.com"
                label="Email Address"
                id="email"
                // required
                pattern={/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/}
                message="Please enter valid email"
              />
              <FormGroup
                register={register}
                errors={errors.password}
                type="password"
                placeholder="Password"
                label="Password"
                id="password"
                // required
                pattern={/^([a-zA-Z0-9@*#$%^&*!]{6,15})$/}
                message="Password should contain 6–15 characters"
              />
              <FormGroup
                register={register}
                errors={errors.joinDate}
                type="date"
                label="Joining Date"
                id="joinDate"
                // required
              />
              <FormGroup
                register={register}
                errors={errors.position}
                type="text"
                placeholder="Position"
                label="Position"
                id="position"
                // required
              />
              <FormGroup
                register={register}
                errors={errors.dateOfBirth}
                type="date"
                label="Date Of Birth"
                id="dateOfBirth"
                // required
                pattern={/^\d{4}-\d{2}-\d{2}$/}
                message="Please enter valid date (YYYY-MM-DD)"
              />
              <FormGroup
                register={register}
                errors={errors.superuser}
                type="checkbox"
                id="superuser"
              />
            </div>

            <div className="col-6">
              <FormGroup
                register={register}
                errors={errors.aadharNo}
                type="text"
                placeholder="XXXX XXXX XXXX"
                label="Aadhar Card No"
                id="aadharNo"
                // required
                pattern={/^[2-9][0-9]{3} [0-9]{4} [0-9]{4}$/}
                message="Enter valid Aadhar number"
              />
              <FormGroup
                register={register}
                errors={errors.panNo}
                type="text"
                placeholder="Enter your PAN number"
                label="PAN No"
                id="panNo"
                // required
                pattern={/[A-Z]{5}[0-9]{4}[A-Z]{1}/}
                message="Enter valid PAN number"
              />
              <FormGroup
                register={register}
                errors={errors.address}
                type="text"
                placeholder="City, State"
                label="Address"
                id="address"
                // required
              />
              <FormGroup
                register={register}
                errors={errors.linkedIn}
                type="text"
                placeholder="Enter your LinkedIn ID"
                label="LinkedIn ID"
                id="linkedIn"
                // required
              />
              <FormGroup
                register={register}
                errors={errors.githubId}
                type="text"
                placeholder="Enter your GitHub ID"
                label="GitHub ID"
                id="githubId"
                // required
              />
              <FormGroup
                register={register}
                errors={errors.tel}
                type="tel"
                placeholder="+91XXXXXXXXXX"
                label="Phone Number"
                id="tel"
                // required
                pattern={/^[+]{1}(?:[0-9\-\(\)\/.\s]){6,15}[0-9]{1}$/}
                message="Please enter valid phone number"
              />
            </div>
          </div>
          <Button variant="primary" type="submit" className="w-100 p-2 mt-3">
            Submit
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default NewUser;

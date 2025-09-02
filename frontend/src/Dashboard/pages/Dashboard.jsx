import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";

import EmpList from "../../User/components/EmpList";
import EmpTable from "../components/EmpTable";
import CardUI from "../../UI/CardUI";
import LeaveUI from "../../UI/LeaveUI";
import WelcomeUI from "../../UI/WelcomeUI";

const Dashboard = () => {
  const [employee, setEmployee] = useState([]);

  useEffect(() => {
    const getEmployeeDetails = async () => {
      try {
        const response = await axios.get(
          `https://employee-management-system-ujnj.onrender.com/api/users/`
        );
        setEmployee(response.data.user);
      } catch (error) {
        console.log("error is:", error);
      }
    };
    getEmployeeDetails();
  }, []);

  return (
    <div className="container-fluid mt-3">
      <div className="row">
        <div className="col-lg-8 col-md-12">
          <CardUI width="w-100">
            <WelcomeUI employee={{ name: "Guest User" }} /> 
            {/* Default guest since auth is bypassed */}
          </CardUI>
        </div>
        <div className="col-lg-4 col-md-12">
          <CardUI>
            <LeaveUI employee={employee} superuser={true} /> 
            {/* Assume superuser so +Add Employee works */}
          </CardUI>
        </div>
      </div>

      <div className="container-fluid">
        <div className="d-flex justify-content-end me-4 mb-3">
          <Link to={"/signup"}>
            <Button className="custom-button bg-white mt-3">
              + Add a New Employee
            </Button>
          </Link>
        </div>
        <div className="row">
          <div className="col-lg-4 col-md-5">
            <EmpTable employee={employee} />
          </div>
          <div className="col-lg-8 col-md-7">
            <EmpList employee={employee} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

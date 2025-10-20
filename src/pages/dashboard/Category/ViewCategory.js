/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable eqeqeq */
/* eslint-disable react/jsx-no-script-url */
/* eslint-disable arrow-body-style */
/* eslint-disable no-script-url */
/* eslint-disable react/button-has-type */
import React from 'react';
import './viewelement.css';
import { useLocation } from 'react-router';

const ViewElement = () => {
  const location = useLocation();
  const data = location?.state?.order?.users;
  console.log(data, 'data');

  return (
    <>
      <div className="container">
        <div className="main-body">
          <div className="row gutters-sm">
            <div className="col-md-12">
              <div className="card mb-3">
                <div className="card-body">
                  <div className="row" style={{ gap: '25px' }}>
                    <div className="row" style={{ gap: '25px' }}>
                      <h2 className="fw-bold text-center">Booking Customer Details</h2>
                      <div className="col-sm-12 columns d-flex justify-content-center">
                        <div className="width">
                          <img
                            src={data?.image}
                            alt=""
                            style={{ height: '160px', width: '160px', borderRadius: '50%' }}
                          />
                        </div>
                      </div>
                      <div className="col-sm-12 columns">
                        <div>
                          <h6 className="mb-0">First Name</h6>
                        </div>
                        <div className="width">
                          <div className="col-sm-12 text-secondary">{data?.fname}</div>
                        </div>
                      </div>
                      <div className="col-sm-12 columns">
                        <div>
                          <h6 className="mb-0">Last Name</h6>
                        </div>
                        <div className="width">
                          <div className="col-sm-12 text-secondary">{data?.lname}</div>
                        </div>
                      </div>
                      <div className="col-sm-12 columns">
                        <div>
                          <h6 className="mb-0">Email</h6>
                        </div>
                        <div className="width">
                          <div className="col-sm-12 text-secondary">{data?.email}</div>
                        </div>
                      </div>
                      <div className="col-sm-12 columns">
                        <div>
                          <h6 className="mb-0">Address</h6>
                        </div>
                        <div className="width">
                          <div className="col-sm-12 text-secondary">{data?.address}</div>
                        </div>
                      </div>
                      <div className="col-sm-12 columns">
                        <div>
                          <h6 className="mb-0">City</h6>
                        </div>
                        <div className="width">
                          <div className="col-sm-12 text-secondary">{data?.city}</div>
                        </div>
                      </div>
                      <div className="col-sm-12 columns">
                        <div>
                          <h6 className="mb-0">Mobile Number</h6>
                        </div>
                        <div className="width">
                          <div className="col-sm-12 text-secondary">{data?.mobile_number}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewElement;

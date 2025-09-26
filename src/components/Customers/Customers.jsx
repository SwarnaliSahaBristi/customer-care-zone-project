import React, { use } from "react";
import greenCircle from "../../assets/Ellipse 22.png";
// import yellowCircle from "../../assets/Ellipse 22 (1).png";
import calendar from "../../assets/Vector (1).png";

const Customers = ({ customerPromise }) => {
  const customerData = use(customerPromise);
  console.log(customerData);

  return (
    <div className="grid grid-cols-12 gap-6 max-w-[1200px] mx-auto mb-10">
      {/* customer tickets */}
      <div className="col-span-12 md:col-span-9">
        <h2 className="font-bold text-2xl">Customer Tickets</h2>
        
        
        <div className="grid lg:grid-cols-2 gap-4">
            {customerData.map((customer) => (
          <div className="card bg-base-100 card-xs shadow-lg px-3 py-2">
            <div className="card-body">
              <div className="flex justify-between">
                <h2 className="card-title">{customer.title}</h2>
                <div className="flex justify-center items-center">
                  <button className="btn bg-green-100 rounded-3xl">
                    <img
                      className="w-[15px] h-[15px]"
                      src={greenCircle}
                      alt=""
                    />
                    {customer.status}
                  </button>
                </div>
              </div>
                <p className="text-[15px]">{customer.description}</p>
              <div className="card-actions flex justify-between">
                <div className="flex gap-3">
                  <p className="text-[13px]">{customer.id}</p>
                  <p className="text-red-500 font-semibold">{customer.priority}</p>
                </div>
                <div className="flex gap-3">
                  <p className="text-[13px]">{customer.customer}</p>
                  <div className="flex justify-center items-center gap-3">
                    <img src={calendar} alt="" />
                    <p className="text-[13px]">{customer.createdAt}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        </div>

        
      </div>

      {/* task status */}
      <div className="col-span-12 md:col-span-3 bg-amber-300">
        <h2 className="font-bold text-2xl">Task Status</h2>
      </div>
    </div>
  );
};

export default Customers;

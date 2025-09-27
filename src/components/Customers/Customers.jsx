import React, { use, useEffect} from "react";
import calendar from "../../assets/Vector (1).png";
import { toast } from "react-toastify";

const Customers = ({ customerPromise,inProgress,setInProgress }) => {
  const customerData = use(customerPromise);
//   console.log(customerData);
    const handleCardClick = (customer) => {
    toast(`Customer Card Clicked! ${customer.id}, ${customer.title}`);
};

    useEffect(() => {
    setInProgress(customerData);
  }, []);

  return (
    <div className="bg-slate-100">
        <div className="grid grid-cols-12 gap-6 max-w-[1200px] mx-auto">
      {/* customer tickets */}
      <div className="col-span-12 md:col-span-9">
        <h2 className="font-bold text-2xl">Customer Tickets</h2>
        
        
        <div className="grid lg:grid-cols-2 gap-4">
            {customerData.map((customer) => (
          <div key={customer.id} className="card bg-base-100 card-xs shadow-xl px-3 py-2" onClick={()=>{handleCardClick(customer)}}>
            <div className="card-body">
              <div className="flex justify-between">
                <h2 className="card-title">{customer.title}</h2>
                <div className="flex justify-center items-center">
                  <button className={`btn rounded-3xl ${customer.status == 'Open' ? "bg-green-100" : "bg-[#F8F3B9]"}`}>
                    {customer.status}
                  </button>
                </div>
              </div>
                <p className="text-[15px]">{customer.description}</p>
              <div className="card-actions flex justify-between">
                <div className="flex gap-3">
                  <p className="text-[13px]">{customer.id}</p>
                  <span className={`font-semibold ${customer.priority== 'HIGH PRIORITY' ? "text-red-500" : customer.priority== 'MEDIUM PRIORITY' ? "text-[#FEBB0C]" : "text-[#02A53B]"}`}>{customer.priority}</span>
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
      <aside className="col-span-12 md:col-span-3">
        <h2 className="font-bold text-2xl">Task Status</h2>

        {
            inProgress.map(customer=> <div className="bg-white p-4 rounded-lg">
            <h2 className="font-semibold text-lg text-center">{customer.title}</h2>
            <button className="btn text-white bg-green-500 btn-block">Complete</button>
        </div>)
        }
        
      </aside>
      
    </div>
    </div>
  );
};

export default Customers;

import Footer from "./components/Footer/Footer";

import "./App.css";
import PendingSubmit from "./components/PendingSubmit/PendingSubmit";
import Customers from "./components/Customers/Customers";
import { Suspense, useState} from "react";
import Navbar from "./components/Navbar/Navbar";
import { ToastContainer} from 'react-toastify';


const fetchCustomers = async () =>{
    const res =await fetch("/customers.json")
    return res.json();
}
const customerPromise = fetchCustomers();
function App() {
  const [inProgress, setInProgress] = useState([]);
  // console.log(inProgress)
  return (
    <>
      <Navbar></Navbar>

      <PendingSubmit inProgress={inProgress}></PendingSubmit>

      <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
        <Customers inProgress={inProgress} setInProgress={setInProgress} customerPromise={customerPromise}></Customers>
      </Suspense>

      <Footer></Footer>

      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;

import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";

import "./App.css";
import PendingSubmit from "./components/PendingSubmit/PendingSubmit";
import Customers from "./components/Customers/Customers";
import { Suspense } from "react";


const fetchCustomers = async () =>{
    const res =await fetch("/customers.json")
    return res.json();
}

function App() {
  const customerPromise = fetchCustomers();
  return (
    <>
      <Navbar></Navbar>

      <PendingSubmit></PendingSubmit>

      <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
        <Customers customerPromise={customerPromise}></Customers>
      </Suspense>

      <Footer></Footer>
    </>
  );
}

export default App;

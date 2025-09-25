import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";

import "./App.css";

function App() {
  return (
    <>
      <Navbar></Navbar>

      <div className="grid lg:grid-cols-2 grid-cols-1 gap-[20px] my-[50px] max-w-[1200px] mx-auto bg-image-container">
        <div className="rounded-md p-7 text-white h-[250px] flex flex-col items-center justify-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
          <h2 className="text-[35px] font-bold">Submitted</h2>
          <p className="font-semibold text-[26px]">0</p>
        </div>

        <div className="rounded-md p-7 text-white h-[250px] bg-gradient-to-r from-[#54CF68] to-[#00827A] flex flex-col items-center justify-center">
          <h2 className="text-[35px] font-bold">Reviewed</h2>
          <p className="font-semibold text-[26px]">0</p>
        </div>
      </div>

      <Footer></Footer>
    </>
  );
}

export default App;

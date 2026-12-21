import LotCalculator from "../components/LotCalculator";

const MainScreen = () => {
  return (
    <>
      <div className="bg-red-500 text-white text-center">
        This Site is Still Development. There May be some inconsistency
      </div>

      <div className="main-screen-container md:flex">
        <div className="left-container border-2 w-full h-60 md:w-[20rem] md:h-screen">
          <h3 className="text-center text-2xl text-[#1e1907] p-1 bg-[#bdb493]">
            Select Tool
          </h3>
        </div>
        <div className="middle-container bg-amber-200 border-2 w-full h-full">
          <div className="content">
            <LotCalculator />
          </div>
        </div>
        {/* <div className="right-container border-2"></div> */}
      </div>
    </>
  );
};

export default MainScreen;

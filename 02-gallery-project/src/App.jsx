import React, { useEffect, useState } from 'react'
import { getImages } from "./services/api";
import Card from './components/Card';
import Pagination from "./components/Pagination";
import Loader from "./components/Loader";

const App = () => {

const [userData, setUserData] = useState([]);
const [index, setIndex] = useState(1);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const getData = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await getImages(index);

    setUserData(response.data);
  } catch (err) {
    setError("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};
  useEffect(function () {
    getData()
  }, [index])


  let printUserData;
    if (loading) {
      printUserData = <Loader />;
    }else if (error) {
        printUserData = (
        <h2 className="text-red-500 text-xl text-center w-full">
          {error}
        </h2>
      );
    }else if (userData.length > 0) {
      printUserData = userData.map((elem) => (
        <Card key={elem.id} elem={elem} />
      ));
    }else {
      printUserData = (
        <h2 className="text-gray-400 text-center w-full">
          No Images Found
        </h2>
      );
    }

    const handlePrev = () => {
    if (index > 1) {
      setUserData([]);
      setIndex((prev) => prev - 1);
    }
  };

    const handleNext = () => {
      setUserData([]);
      setIndex((prev) => prev + 1);
  };

    return (
    <div className="min-h-screen bg-black text-white px-6 py-8">
        <h1 className='text-4xl font-bold text-center mb-8 text-amber-300'>
          Gallery
        </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center min-h-[80vh] p-4">
          {printUserData}
      </div>

      <Pagination
        index={index}
        loading={loading}
        onPrev={handlePrev}
        onNext={handleNext}
      />

    </div>
  )
}

export default App
import axios from "axios"
import { useEffect, useState } from "react";



function App() {

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  const getQuote = async () => {
    try {
      const { data } = await axios(
        "https://www.drivebird.com/api/quotes/random?count=1"
      );

      setQuote(data?.data?.[0]?.quote);
      setAuthor(data?.data?.[0]?.author);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getQuote()
  }, [])

  return (
  <>
  <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6 font-sans">
    <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-lg shadow-sm p-8 md:p-10">
      {/* Quote mark */}
      <div className="text-gray-300 text-5xl font-serif leading-none mb-2 select-none">
        &ldquo;
      </div>

      {/* Quote text */}
      <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-normal">
        {quote}
      </p>

      {/* Author */}
      <p className="mt-6 text-right text-base md:text-lg text-gray-500 font-medium">
        — {author}
      </p>

      {/* Divider */}
      <div className="mt-6 border-t border-gray-200" />

      {/* Button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={() => { getQuote() }}
          className="px-6 py-2.5 bg-gray-800 text-white text-sm font-medium rounded-md hover:bg-gray-700 active:bg-gray-900 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
        >
          New Quote
        </button>
      </div>
    </div>
  </div>
</>
  )
}

export default App

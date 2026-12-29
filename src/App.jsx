import axios from "axios"
import { useEffect, useState } from "react";



function App() {

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  const getQuote = async () => {


    const { data } = await axios("https://dummyjson.com/quotes/random");

      setQuote(data?.quote)
      setAuthor(data?.author)

  };

  useEffect(() => {
    getQuote()
  }, [])

  return (
    <>
      <div className="min-h-screen bg-white flex items-center justify-center p-6 font-sans">
        <div className="text-center max-w-2xl">
          <p className="text-2xl md:text-3xl font-medium text-[#0f2547] leading-relaxed">
            "{quote}"
          </p>
          <p className="mt-4 flex justify-end mx-2 text-lg text-gray-600 font-medium">
            — {author}
          </p>
        </div>
      </div>
    </>
  )
}

export default App

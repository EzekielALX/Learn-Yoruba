import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [dailyWord, setDailyWord] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:4000/api/daily-word")
      .then(res => setDailyWord(res.data));
  }, []);

  return (
    <div>
      <h1>LearnYoruba</h1>
      {dailyWord ? (
        <div>
          <h2>Word of the Day</h2>
          <p>{dailyWord.word} - {dailyWord.translation}</p>
          <audio controls src={dailyWord.audio}></audio>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}


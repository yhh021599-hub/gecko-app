"use client";

import {  useEffect,useState } from "react";

export default function Home() {
  const [showInput, setShowInput] = useState(false);

  const [name, setName] = useState("");

  const [birth, setBirth] = useState("");

  const [species, setSpecies] = useState("");

  const [geckos, setGeckos] = useState<
    { name: string; birth: string; species: string; 
    }[]
 >(() => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("geckos");

    return saved ? JSON.parse(saved) : [];
  }

  return [];
});
  useEffect(() => {
    localStorage.setItem(
      "geckos",
      JSON.stringify(geckos)
    );
  }, [geckos]);
  
   function addGecko() {
    if (name === "" || birth === "" || species === "") return;

    const newGecko = {
      name: name,
      birth: birth,
      species: species,
    };

    setGeckos([...geckos, newGecko]);

    setName("");
    setBirth("");
    setSpecies("");
  }
    function deleteGecko(indexToDelete: number) {
    const updatedGeckos = geckos.filter(
      (_, index) => index !== indexToDelete
    );

    setGeckos(updatedGeckos);
  }
  function calculateAge(birthDate: string) {
    const today = new Date();

    const birthDay = new Date(birthDate);

    let years = today.getFullYear() - birthDay.getFullYear();

    let months =
      today.getMonth() - birthDay.getMonth();

    if (months < 0) {
      years--;
      months += 12;
    }
    if (years <= 0) {
      return `${months}개월`;
    }

    return `${years}살 ${months}개월`;
  }

  return (
    <main className="min-h-screen bg-zinc-900 text-white p-10">
      <h1 className="text-4xl font-bold">
        MOCOCO 🦎
      </h1>

      <p className="mt-4 text-lg text-zinc-300">
        크레스티드 게코 관리 시작!
      </p>

      <button
        onClick={() => setShowInput(true)}
        className="mt-8 bg-emerald-900 hover:bg-green-400 px-6 py-3 rounded-xl text-lg font-semibold hover:bg-green-400 transition"
      >
        + 도마뱀 추가하기
      </button>

      {showInput && (
        <div className="mt-8 flex flex-col gap-3 max-w-md">
          <input
            type="text"
            placeholder="도마뱀 이름 입력"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full max-w-md px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700"
          />
          <input
            type="text"
            placeholder="종류 입력"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            className="px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700"
          />

          <input
            type="date"
            value={birth}
            onChange={(e) => setBirth(e.target.value)}
            className="px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700"
          />
          <button
            onClick={addGecko}
            className="bg-green-500 px-6 py-3 rounded-x1 hover:bg-blue-400 transition self-start"
          >
            저장

          </button>
        </div>
      )}
       <div className="mt-10 grid gap-4">
        {geckos.map((gecko, index) => (
          <div
            key={index}
            className="bg-zinc-800 p-5 rounded-2xl border border-zinc-700"
          >
            <h2 className="text-2xl font-bold">
              🦎 {gecko.name}
            </h2>
            <p className="mt-2 text-zinc-300">
              종류: {gecko.species}
            </p>

            <p className="mt-2 text-zinc-300">
              생일: {gecko.birth}
            </p>
            <p className="mt-2 text-green-400 font-semibold">
              {calculateAge(gecko.birth)}
            </p>
            <button
              onClick={() => deleteGecko(index)}
              className="mt-4 bg-red-500 px-4 py-2 rounded-xl hover:bg-red-400 transition"
            >
              삭제
            </button>

          </div>
        ))}
      </div>
    </main>
  );
}
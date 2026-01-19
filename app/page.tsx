"use client";

import { useState,useMemo } from "react";
import useSWR from "swr";

interface Character {
  id: number;
  name: string;
  image: string;
  ki: string;
  maxKi: string;
  race: string;
  affiliation: string;
}

interface CharacterResponse {
  items: Character[];
}

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function Page() {
  const [search, setSearch] = useState("");
  const { data, error, isLoading } = useSWR<CharacterResponse>("https://dragonball-api.com/api/characters?limit=30",fetcher);
  const filteredCharacters = useMemo(() => {
  if (!data?.items) return [];
  return data.items.filter(char =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );
}, [search, data]);


  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        Loading
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        Failed to load characters
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black p-6">
      <h1 className="text-3xl text-white font-bold text-center mb-6">
        Dragon Ball Characters
      </h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search characters..."
          className="p-2 rounded-md w-64 text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredCharacters?.length === 0 && search && (<p className="text-white text-center">No characters found</p>)}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredCharacters?.map((char) => (<CharacterCard key={char.id} char={char} />))}
      </div>
    </main>
  );
}

function CharacterCard({ char }: { char: Character }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4">
      <img
        src={char.image}
        alt={char.name}
        className="h-48 w-full object-contain mb-4 transition-transform duration-3000 hover:scale-200"
      />

      <h2 className="text-lg font-semibold text-center">{char.name}</h2>

      <p className="text-sm text-gray-600 text-center">Ki: {char.ki}</p>
      <p className="text-sm text-gray-600 text-center">Total Ki: {char.maxKi}</p>
      <p className="text-sm text-gray-600 text-center">
        Affiliation: {char.affiliation}
      </p>
    </div>
  );
}

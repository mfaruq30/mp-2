import WizardWorld from "./components/WizardWorld.tsx";
import styled from "styled-components";
import { useEffect, useState } from "react";
import type { Elixir } from "./interfaces/Elixir.ts";

const ParentDiv = styled.div`
  width: 80%;
  margin: 0 auto;
  border: 5px darkblue solid;
  margin-top: 20px;
`;

export default function App() {
  // useState Hook to store Data.
  const [data, setData] = useState<Elixir[]>([]);

  // useEffect Hook for error handling and re-rendering.
  useEffect(() => {
    async function fetchData(): Promise<void> {
      // Fetch elixirs from Wizard World API
      const rawData = await fetch("https://wizard-world-api.herokuapp.com/Elixirs");
      const elixirs: Elixir[] = await rawData.json();
      setData(elixirs.slice(0, 12)); // show only 12 so UI is clean
    }

    fetchData()
      .then(() => console.log("Wizard data fetched successfully"))
      .catch((e: Error) => console.log("There was an error: " + e));
  }, [data.length]);

  return (
    <ParentDiv>
      <h1 style={{ padding: "16px" }}>Wizard World Elixirs</h1>
      <WizardWorld data={data} />
    </ParentDiv>
  );
}
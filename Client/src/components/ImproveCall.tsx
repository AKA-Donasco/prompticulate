import type { Dispatch, SetStateAction } from "react";
import type { AnalysisState, DirectionOption } from "../App";
import { useState } from "react";
import { LoadingScreen } from "../App";

export default function ImproveCall({
  onTabChange,
  setAnalysis,
  setDone,
  prompt,
}: {
  onTabChange: (tab: string) => void;
  setAnalysis: Dispatch<SetStateAction<AnalysisState>>;
  setDone: (state: boolean) => void;
  prompt?: string;
}) {
  const [initialSent, setInitialSent] = useState<boolean>(true);
  const [initialFetched, setInitialFetched] = useState<boolean>(false);

  const sendToFetch = async () => {
    try {
      console.log("sent");
      const response = await fetch("http://localhost:3001/api/improve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt,
        }),
      });

      const data = await response.json();

      console.log("received");
      setInitialFetched(true);
      onTabChange("direction");
      setDone(false);
      setAnalysis((prev) => ({
        ...prev,
        direction: data.direction.map(
          (node: {
            title: string;
            description: string;
            options: DirectionOption[];
          }) => ({
            title: node.title,
            description: node.description,
            options: node.options,
            selectedOption: null,
          }),
        ),
        structure: {
          ...data.structure,
          selectedFormat: null,
          selectedStyle: null,
        },
        constraints: data.constraints.map(
          (node: {
            title: string;
            impact: string;
            reason: string;
            constraint: string;
          }) => ({
            title: node.title,
            impact: node.impact,
            reason: node.reason,
            constraint: node.constraint,
            isAdded: false,
          }),
        ),
      }));
    } catch (error) {
      console.error(error);
      setInitialSent(false);
      setInitialFetched(false);
    }
  };
  sendToFetch();
  if (initialSent) {
    if (!initialFetched) {
      return <LoadingScreen />;
    }
  }
}

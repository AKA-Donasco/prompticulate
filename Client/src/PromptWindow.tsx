import type { AnalysisState, DiagnosticsState } from "./App";
import {
  BrandTitle,
  LoadingScreen,
  Searchbar,
  TypingText,
  createEmptyDiagnostics,
} from "./App";
import type { Dispatch, SetStateAction } from "react";
import { useState, useEffect } from "react";

export default function PromptWindow({
  onTabChange,
  analysis,
  setAnalysis,
  deliverMode,
  prompt,
  setPrompt = () => "",
  setDiagnostics = () => createEmptyDiagnostics(),
  diagnostics = createEmptyDiagnostics(),
}: {
  onTabChange: (tab: string) => void;
  analysis: AnalysisState;
  setAnalysis: Dispatch<SetStateAction<AnalysisState>>;
  deliverMode?: string;
  prompt?: string;
  setPrompt: Dispatch<SetStateAction<string>>;
  setDiagnostics: Dispatch<SetStateAction<DiagnosticsState>>;
  diagnostics?: DiagnosticsState;
}) {
  const [initialSent, setInitialSent] = useState<boolean>(false);
  const [initialFetched, setInitialFetched] = useState<boolean>(false);

  const sendPrompt = async () => {
    console.log("Button clicked");
    const trimmedPrompt = prompt ? prompt.trim() : "";
    if (trimmedPrompt.length === 0) return;

    console.log(trimmedPrompt);

    setInitialSent(true);
    setInitialFetched(false);

    if (deliverMode === "improve") {
      try {
        const response = await fetch("http://localhost:3001/api/improve", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt: trimmedPrompt,
          }),
        });

        const data = await response.json();

        setInitialFetched(true);
        onTabChange("direction");
        setAnalysis((prev) => ({
          ...prev,
          direction: data.direction.map(
            (node: { title: string; options: string[] }) => ({
              id: node.title.toLowerCase().replace(/\s+/g, "-"),
              title: node.title,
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
    } else if (deliverMode === "analyse") {
      try {
        const response = await fetch("http://localhost:3001/api/analyse", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt: trimmedPrompt,
          }),
        });

        const data = await response.json();

        setInitialFetched(true);
        onTabChange("home");
        setDiagnostics(data);
      } catch (error) {
        console.error(error);
        setInitialSent(false);
        setInitialFetched(false);
      }
    }
  };

  if (initialSent) {
    if (!initialFetched) {
      return <LoadingScreen />;
    }
  }

  return (
    <div className="promptWindow">
      <div className="promptWindow-backdrop" />
      <div className="promptWindow-content">
        <div className="promptWindow-content-top">
          <BrandTitle />
          <button className="prompt-send" onClick={() => sendPrompt()}>
            Deliver Prompt
          </button>
        </div>
        <p className="promptWindow-firstText">
          <TypingText
            text="Let's Start Engineering..."
            active={true}
            speed={110}
          />
        </p>
        <Searchbar
          id="promptInput"
          placeholder="Enter your prompt here..."
          width="94%"
          height="50%"
          margin="5%"
          fontSize="1.5rem"
          padding="2rem"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
        />
      </div>
    </div>
  );
}

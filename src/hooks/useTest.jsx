import { useContext } from "react";
import { TestContext } from "../Contexts/TestContext";

export function useTest() {
  return useContext(TestContext);
}

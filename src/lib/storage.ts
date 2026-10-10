import fs from "fs";
import path from "path";
import { PortfolioData, initialPortfolioData } from "@/data/initialData";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "portfolio.json");

export function getPortfolioData(): PortfolioData {
  try {
    if (!fs.existsSync(DATA_FILE_PATH)) {
      // Create portfolio.json with initial data if it doesn't exist yet
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(initialPortfolioData, null, 2), "utf-8");
      return initialPortfolioData;
    }
    const fileContent = fs.readFileSync(DATA_FILE_PATH, "utf-8");
    const parsed = JSON.parse(fileContent);
    return { ...initialPortfolioData, ...parsed };
  } catch (error) {
    console.error("Error reading portfolio data:", error);
    return initialPortfolioData;
  }
}

export function savePortfolioData(data: PortfolioData): boolean {
  try {
    const dir = path.dirname(DATA_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error saving portfolio data:", error);
    return false;
  }
}

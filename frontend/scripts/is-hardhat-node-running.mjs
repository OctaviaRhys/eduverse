import { execSync } from "child_process";

try {
  execSync("node -v", { stdio: "ignore" });
  process.exit(0);
} catch {
  process.exit(1);
}



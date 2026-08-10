import { useEffect } from "react";

import { useAppSelector } from "@/app/hooks";

import AppRoutes from "./routes/AppRoutes";

function App() {
  const theme = useAppSelector((state) => state.theme.currentTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return <AppRoutes />;
}

export default App;

// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** Runs before the app (index.html lists it first), so the page never paints in the wrong theme. */
import { applyTheme, readTheme } from "./state/theme";

applyTheme(readTheme());

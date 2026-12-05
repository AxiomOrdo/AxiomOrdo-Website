import { renderToString } from "react-dom/server";
import ConversionHome from "./ConversionHome";
export function render() { return renderToString(<ConversionHome />); }

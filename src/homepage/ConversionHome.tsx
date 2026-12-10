import { useEffect, useState } from "react";
import { Articles } from "./components/Articles";
import { GroupBrands } from "./components/GroupBrands";
import { Hero } from "./components/Hero";
import { SignalProof } from "./components/SignalProof";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { ToolsIndex } from "./components/ToolsIndex";
import { experiment } from "./content";
import PageFaq from "../lib/PageFaq";
import "../lib/page-faq.css";

/**
 * Which arm of the "repeat the Signal action after the example" hypothesis to
 * show. The static HTML is always the control. The preview parameter switches
 * arms after load so each can be reviewed by hand; it assigns nobody and
 * records nothing.
 */
function useRepeatSignalAction(): boolean {
  const { onByDefault, previewParam, previewValue } = experiment.repeatSignalAction;
  const [on, setOn] = useState(onByDefault);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(previewParam);
    if (requested === previewValue) setOn(true);
    if (requested === "control") setOn(false);
  }, [previewParam, previewValue]);

  return on;
}

/**
 * AxiomOrdo homepage. Order follows the brief: one promise and one paid action
 * in the first screen, the tools index immediately below, then product proof,
 * then the group's other brands and its articles. Company identity is in the
 * footer.
 */
export default function ConversionHome() {
  const repeatSignalAction = useRepeatSignalAction();

  return (
    <div className="conversion-homepage bg-paper text-ink">
      <a
        href="#main"
        className="absolute left-4 top-3 z-50 -translate-y-[200%] rounded-full bg-card px-5 py-3 text-sm font-semibold text-ink focus-visible:translate-y-0"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="bg-paper" data-signal-cta={repeatSignalAction ? "after-example" : "control"}>
        <Hero />
        <ToolsIndex />
        <SignalProof repeatAction={repeatSignalAction} />
        <GroupBrands />
        <Articles />
        <PageFaq route="/" />
      </main>
      <SiteFooter />
    </div>
  );
}

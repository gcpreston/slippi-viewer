import { customElement } from "solid-element";
import { MiniApp, setReplayPointerWrapper } from "~/components/MiniApp";
import { createRenderOptions, RenderOptions, RenderOptionsContext } from "~/state/renderOptions";

interface HTMLSlippiViewer extends HTMLElement {
  setReplay(replayFile: File): void;
  setRenderOptions(options: Partial<RenderOptions>): void;
  spectate(wsUrl: string): void;
  clear(): void;
}

customElement("slippi-viewer", { zipsBaseUrl: "/" },
  (props, { element }) => {
    // The @font-face rule used in the Material Icons CSS must be declared
    // in the main document.
    // https://stackoverflow.com/a/60526280
    element.innerHTML = '<link href="https://fonts.googleapis.com/icon?family=Material+Icons|Material+Icons+Outlined" rel="stylesheet" />';

    element.setReplay = (file: File) => {
      setReplayPointerWrapper({ mode: "replay", file });
    };
    const { options, setRenderOptions } = createRenderOptions();
    element.setRenderOptions = setRenderOptions;
    element.spectate = (url: string) => {
      setReplayPointerWrapper({ mode: "spectate", url });
    };
    element.clear = () => {
      setReplayPointerWrapper(null);
    };
    return (
      <RenderOptionsContext.Provider value={options}>
        <MiniApp zipsBaseUrl={props.zipsBaseUrl} />
      </RenderOptionsContext.Provider>
    ) as HTMLSlippiViewer;
  });

import {
  attr,
  css,
  customElement,
  FASTElement,
  html,
} from "@microsoft/fast-element";
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  Code2,
  Layers,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-static";

const ICONS = {
  "alert-circle": AlertCircle,
  "check-circle": CheckCircle2,
  circle: Circle,
  code: Code2,
  layers: Layers,
  plus: Plus,
  refresh: RefreshCw,
  shield: ShieldCheck,
  sparkles: Sparkles,
  trash: Trash2,
} as const;

export type UiIconName = keyof typeof ICONS;

const template = html<UiIcon>`<span
  class="icon-host"
  part="icon"
  aria-hidden="true"
></span>`;

const styles = css`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    line-height: 0;
  }

  .icon-host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  svg {
    display: block;
    width: var(--ui-icon-size, 1rem);
    height: var(--ui-icon-size, 1rem);
  }
`;

@customElement({
  name: "ui-icon",
  template,
  styles,
})
export class UiIcon extends FASTElement {
  @attr public name: UiIconName = "sparkles";
  @attr public size = "16";

  public override connectedCallback(): void {
    super.connectedCallback();
    this.syncSvg();
  }

  public nameChanged(): void {
    this.syncSvg();
  }

  public sizeChanged(): void {
    this.syncSize();
  }

  private syncSize(): void {
    const px = Number(this.size);
    const resolved = Number.isFinite(px) && px > 0 ? `${px}px` : "1rem";
    this.style.setProperty("--ui-icon-size", resolved);
  }

  private syncSvg(): void {
    this.syncSize();
    const host = this.shadowRoot?.querySelector(".icon-host");
    if (!host) {
      return;
    }

    const rawSvg = ICONS[this.name] ?? ICONS.sparkles;
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawSvg, "image/svg+xml");
    const svg = doc.documentElement;

    if (svg.tagName.toLowerCase() === "svg") {
      host.replaceChildren(document.importNode(svg, true));
    }
  }
}

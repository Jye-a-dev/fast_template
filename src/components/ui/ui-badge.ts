import {
  attr,
  css,
  customElement,
  FASTElement,
  html,
} from "@microsoft/fast-element";

export type UiBadgeVariant =
  "neutral" | "info" | "success" | "warning" | "danger";

const template = html<UiBadge>`
  <span part="badge">
    <slot></slot>
  </span>
`;

const styles = css`
  :host {
    display: inline-flex;
    align-items: center;
    border-radius: 9999px;
    border: 1px solid rgba(148, 163, 184, 0.25);
    background: rgba(30, 41, 59, 0.75);
    color: rgb(226, 232, 240);
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1;
    padding: 0.3rem 0.65rem;
    letter-spacing: 0.01em;
  }

  :host([variant="info"]) {
    border-color: rgba(56, 189, 248, 0.35);
    background: rgba(14, 165, 233, 0.14);
    color: rgb(125, 211, 252);
  }

  :host([variant="success"]) {
    border-color: rgba(52, 211, 153, 0.35);
    background: rgba(16, 185, 129, 0.14);
    color: rgb(110, 231, 183);
  }

  :host([variant="warning"]) {
    border-color: rgba(251, 191, 36, 0.35);
    background: rgba(245, 158, 11, 0.14);
    color: rgb(252, 211, 77);
  }

  :host([variant="danger"]) {
    border-color: rgba(248, 113, 113, 0.35);
    background: rgba(239, 68, 68, 0.14);
    color: rgb(252, 165, 165);
  }

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }
`;

@customElement({
  name: "ui-badge",
  template,
  styles,
})
export class UiBadge extends FASTElement {
  @attr public variant: UiBadgeVariant = "neutral";
}

import { ViewTransition, type ReactNode } from "react";

const animation = {
  "nav-forward": "page-forward",
  "nav-back": "page-back",
  default: "none",
};

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={animation} exit={animation} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

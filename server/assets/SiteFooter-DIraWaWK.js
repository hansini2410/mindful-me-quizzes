import { T as jsxRuntimeExports } from "./worker-entry-DNXIGip7.js";
import { L as Link } from "./router-CB5_6C5i.js";
function AmbientBackground() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-[80vh] bg-radial-glow" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute -left-40 top-20 h-[500px] w-[500px] rounded-full opacity-50 blur-[120px] animate-float-slow",
        style: { background: "oklch(0.55 0.22 280 / 0.55)" },
        "aria-hidden": true
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute -right-40 top-1/3 h-[600px] w-[600px] rounded-full opacity-40 blur-[140px] animate-float-slow-alt",
        style: { background: "oklch(0.7 0.16 180 / 0.5)" },
        "aria-hidden": true
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute -bottom-40 left-1/4 h-[500px] w-[700px] rounded-full opacity-30 blur-[150px] animate-pulse-glow",
        style: { background: "oklch(0.65 0.18 320 / 0.45)" },
        "aria-hidden": true
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 opacity-[0.04]",
        style: {
          backgroundImage: "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        },
        "aria-hidden": true
      }
    )
  ] });
}
function SiteHeader() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "relative z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "group flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-8 w-8 items-center justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full bg-gradient-aurora opacity-80 blur-md transition group-hover:opacity-100" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative h-3 w-3 rounded-full bg-gradient-aurora" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl font-medium tracking-tight text-foreground", children: "Aethera" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden items-center gap-10 text-sm text-muted-foreground md:flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "transition-colors hover:text-foreground", children: "Home" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/quiz", className: "transition-colors hover:text-foreground", children: "Take the check-in" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#ethics", className: "transition-colors hover:text-foreground", children: "Ethics" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/quiz",
        className: "rounded-full border border-border bg-surface/60 px-5 py-2 text-sm text-foreground backdrop-blur transition hover:border-primary/40 hover:bg-surface",
        children: "Begin"
      }
    )
  ] }) });
}
function SiteFooter() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "relative z-10 border-t border-border/60 px-6 py-10 md:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-xl text-xs leading-relaxed text-muted-foreground", children: "Aethera is a self-reflection tool and is not a medical diagnosis, clinical evaluation, or substitute for professional care. If you are in crisis, please contact a local helpline or emergency service." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground/70", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Private by design" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "No dark patterns" })
    ] })
  ] }) });
}
export {
  AmbientBackground as A,
  SiteHeader as S,
  SiteFooter as a
};

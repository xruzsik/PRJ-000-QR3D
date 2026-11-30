// Mermaid's flowchart tooltips call selection.transition(), which d3-transition
// adds to d3-selection as a side effect. Mermaid imports from "d3", which is
// marked side-effect free, so webpack drops that patch and hovering a diagram
// throws "tooltipElem.transition is not a function". Importing it here keeps it.
import 'd3-transition';

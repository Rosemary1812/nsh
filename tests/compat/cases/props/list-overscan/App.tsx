import { mount } from "nsh";
import { Window } from "nsh/desktop";
import OverscanList from "../props-list-overscan";

mount(() => (
  <Window id="main">
    <OverscanList />
  </Window>
));

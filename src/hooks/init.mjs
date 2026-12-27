import {registerConfig}    from "config";
import {registerInterface} from "interface";
import {registerSettings}  from "settings";

export default function init() {
  Hooks.once("init", () => {
    registerSettings();
    registerConfig();
    registerInterface();
  });
}

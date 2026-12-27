import {CON}     from "const";
import {setting} from "settings";

export function registerInterface() {
  const {classList} = document.body;
  const hotbarPosition = setting("hotbarPosition");
  if (hotbarPosition !== "center") classList.add(`${CON.ID}-hotbar-${hotbarPosition}`);
  if (setting("hidePlayers")) classList.add(`${CON.ID}-hide-players`);
}

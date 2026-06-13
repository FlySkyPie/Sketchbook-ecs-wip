import type { ControlItem } from "../interfaces/control-item";

export interface UpdateControlHud {
    eventKind: 'update-control-hud',
    eventPaylod: ControlItem[];

}

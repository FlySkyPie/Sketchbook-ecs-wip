import type { EventEntity } from "../../domain/events";
import type { LoadAsset } from "../../domain/events/load-asset";


export abstract class LoadingUtils {
    public static isLoadAsset(event: EventEntity): event is LoadAsset {
        return event.eventKind === 'load-asset';
    }
}
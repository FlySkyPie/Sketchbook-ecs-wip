import type { BaseEntity } from "../../domain/entities";
import type { EventEntity } from "../../domain/events";

import type { AssetEntity } from "./asset";
import type { ThreeEntity } from "./three";

export type Entity =
    Partial<AssetEntity> &
    Partial<BaseEntity> &
    Partial<ThreeEntity> &
    Partial<EventEntity>;

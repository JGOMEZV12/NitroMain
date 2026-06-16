import { useMemo, useState } from 'react';
import { useBetween } from 'use-between';
import { GetSessionDataManager } from '../../api';
import { useRoom } from '../rooms';

export interface IWiredRoomSettings {
    canInspect: boolean;
    canManageSettings: boolean;
    canModify: boolean;
    inspectMask: number;
    isLoaded: boolean;
    modifyMask: number;
    roomId: number;
}

const DEFAULT_ROOM_SETTINGS: IWiredRoomSettings = {
    roomId: 0,
    inspectMask: 0,
    modifyMask: 0,
    canInspect: false,
    canModify: true, // Default to true if not loaded to avoid breaking current functionality
    canManageSettings: false,
    isLoaded: false
};

const useWiredToolsState = () => {
    const { roomSession = null } = useRoom();
    const [roomSettings, setRoomSettings] = useState<IWiredRoomSettings>(DEFAULT_ROOM_SETTINGS);

    // Simplification for now: we'll assume the user can modify if they are in a room they own or have rights
    // but the duckietm code uses server-side data.
    // Since we don't have the composers/events for room settings yet,
    // we'll provide a compatible interface that doesn't break.

    const canModify = useMemo(() => {
        if (!roomSession) return false;
        return true; // Simple implementation for compatibility
    }, [roomSession]);

    return {
        roomSettings: {
            ...roomSettings,
            canModify
        }
    };
};

export const useWiredTools = () => useBetween(useWiredToolsState);

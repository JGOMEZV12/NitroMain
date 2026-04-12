import { BattlePassEvent, BattlePassParser, GetBattlePassComposer } from '@nitrots/nitro-renderer';
import { useCallback, useState } from 'react';
import { useBetween } from 'use-between';
import { SendMessageComposer } from '../../api';
import { useMessageEvent } from '../events';

const useBattlePassState = () =>
{
    const [ parser, setParser ] = useState<BattlePassParser>(null);

    const fetchBattlePassData = useCallback(() =>
    {
        SendMessageComposer(new GetBattlePassComposer());
    }, []);

    useMessageEvent<BattlePassEvent>(BattlePassEvent, event =>
    {
        setParser(event.getParser());
    });

    return {
        parser,
        fetchBattlePassData
    };
}

export const useBattlePass = () => useBetween(useBattlePassState);

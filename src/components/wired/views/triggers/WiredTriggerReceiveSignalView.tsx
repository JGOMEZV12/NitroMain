import { FC, useEffect, useState } from 'react';
import { LocalizeText, WiredFurniType } from '../../../../api';
import { Column, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredTriggerBaseView } from './WiredTriggerBaseView';

export const WiredTriggerReceiveSignalView: FC<{}> = () =>
{
    const [ signal, setSignal ] = useState(0);
    const { trigger = null, setIntParams = null } = useWired();

    const save = () => setIntParams([ signal ]);

    useEffect(() =>
    {
        if(!trigger) return;
        setSignal((trigger.intData.length > 0) ? trigger.intData[0] : 0);
    }, [ trigger ]);

    return (
        <WiredTriggerBaseView hasSpecialInput={ true } requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } save={ save }>
            <Column gap={ 1 }>
                <Text bold>{ LocalizeText('wiredfurni.params.signal') }</Text>
                <input className="form-control form-control-sm" type="number" value={ signal } onChange={ event => setSignal(parseInt(event.target.value)) } />
            </Column>
        </WiredTriggerBaseView>
    );
};

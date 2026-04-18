import { FC, useEffect, useState } from 'react';
import { GetWiredTimeLocale, LocalizeText, WiredFurniType } from '../../../../api';
import { Column, Slider, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredTriggerBaseView } from './WiredTriggerBaseView';

export const WiredTriggeExecutePeriodicallyShortView: FC<{}> = () =>
{
    const [ time, setTime ] = useState(10);
    const { trigger = null, setIntParams = null } = useWired();

    const save = () => setIntParams([ time ]);

    useEffect(() =>
    {
        if(!trigger) return;
        setTime((trigger.intData.length > 0) ? trigger.intData[0] : 10);
    }, [ trigger ]);

    return (
        <WiredTriggerBaseView hasSpecialInput={ true } requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } save={ save }>
            <Column gap={ 1 }>
                <Text bold>{ LocalizeText('wiredfurni.params.settime', [ 'seconds' ], [ GetWiredTimeLocale(time) ]) }</Text>
                <Text small>{ `${ time * 50 } ms` }</Text>
                <Slider
                    max={ 10 }
                    min={ 1 }
                    value={ time }
                    onChange={ value => setTime(value) } />
            </Column>
        </WiredTriggerBaseView>
    );
};

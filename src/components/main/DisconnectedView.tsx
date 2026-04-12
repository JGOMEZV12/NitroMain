import { FC } from 'react';
import { LocalizeText } from '../../api';
import { Base, Flex, Text } from '../../common';

export const DisconnectedView: FC<{}> = props =>
{
    const onReload = () => window.location.reload();

    return (
        <Flex center full keyboard={ false } className="nitro-disconnected">
            <Flex column center gap={ 4 }>
                <Text fontSize={ 1 } className="text-white disconnected-text">
                    { LocalizeText('disconnected.title', [], '¡Desconectad@!') }
                </Text>
                <Text pointer className="text-white text-decoration-underline disconnected-link" onClick={ onReload }>
                    { LocalizeText('disconnected.reload', [], 'Volver a jugar') }
                </Text>
            </Flex>
        </Flex>
    );
}

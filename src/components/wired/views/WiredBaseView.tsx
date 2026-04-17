import { GetRoomEngine, GetSessionDataManager } from '@nitrots/nitro-renderer';
import { CSSProperties, FC, PropsWithChildren, ReactNode, useEffect, useState } from 'react';
import { LocalizeText, WiredFurniType, WiredSelectionVisualizer } from '../../../api';
import { Button, NitroCardContentView, NitroCardHeaderView, NitroCardView, Text } from '../../../common';
import { useWired, useWiredTools } from '../../../hooks';
import { WiredFurniSelectorView } from './WiredFurniSelectorView';

export interface WiredBaseViewProps
{
    wiredType: string;
    requiresFurni: number;
    hasSpecialInput: boolean;
    save: () => void;
    validate?: () => boolean;
    cardStyle?: CSSProperties;
    footer?: ReactNode;
    footerCollapsible?: boolean;
    selectionPreview?: ReactNode;
}

export const WiredBaseView: FC<PropsWithChildren<WiredBaseViewProps>> = props =>
{
    const WIRED_CARD_WIDTH = 244;
    const { wiredType = '', requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE, save = null, validate = null, children = null, hasSpecialInput = false, cardStyle = undefined, footer = null, footerCollapsible = true, selectionPreview = null } = props;
    const [ wiredName, setWiredName ] = useState<string>(null);
    const [ needsSave, setNeedsSave ] = useState<boolean>(false);
    const [ showFooter, setShowFooter ] = useState(false);
    const { trigger = null, setTrigger = null, setIntParams = null, setStringParam = null, setFurniIds = null, setAllowsFurni = null, saveWired = null } = useWired();
    const { roomSettings } = useWiredTools();

    const clearRoomAreaSelection = () =>
    {
        // @ts-ignore
        if (GetRoomEngine().areaSelectionManager) {
            // @ts-ignore
            GetRoomEngine().areaSelectionManager.clearHighlight();
            // @ts-ignore
            GetRoomEngine().areaSelectionManager.deactivate();
        }
    };

    const onClose = () =>
    {
        clearRoomAreaSelection();
        WiredSelectionVisualizer.clearAllSelectionShaders();
        setTrigger(null);
    };

    const onSave = () =>
    {
        if(!roomSettings.canModify) return;
        if(validate && !validate()) return;
        if(save) save();
        setNeedsSave(true);
    };

    useEffect(() =>
    {
        if(!needsSave) return;
        saveWired();
        setNeedsSave(false);
    }, [ needsSave, saveWired ]);

    useEffect(() =>
    {
        if(!trigger) return;
        setShowFooter(false);
        WiredSelectionVisualizer.clearAllSelectionShaders();

        const spriteId = (trigger.spriteId || -1);
        const furniData = GetSessionDataManager().getFloorItemData(spriteId);

        if(!furniData)
        {
            setWiredName(('NAME: ' + spriteId));
        }
        else
        {
            setWiredName(furniData.name);
        }

        if(hasSpecialInput)
        {
            setIntParams(trigger.intData);
            setStringParam(trigger.stringData);
        }
    }, [ trigger, hasSpecialInput, setIntParams, setStringParam ]);

    useEffect(() =>
    {
        if(!trigger) return;

        setFurniIds(prevValue =>
        {
            if(prevValue && prevValue.length)
                WiredSelectionVisualizer.clearSelectionShaderFromFurni(prevValue);

            if(requiresFurni <= WiredFurniType.STUFF_SELECTION_OPTION_NONE) return [];

            if(trigger.selectedItems && trigger.selectedItems.length)
            {
                WiredSelectionVisualizer.applySelectionShaderToFurni(trigger.selectedItems);
                return trigger.selectedItems;
            }

            return [];
        });
    }, [ trigger, requiresFurni, setFurniIds ]);

    useEffect(() =>
    {
        return () => clearRoomAreaSelection();
    }, []);

    useEffect(() =>
    {
        if(!trigger) return;

        setAllowsFurni(requiresFurni);
    }, [ trigger, requiresFurni, setAllowsFurni ]);

    const resolvedCardStyle: CSSProperties = { ...cardStyle };

    if(!resolvedCardStyle.width) resolvedCardStyle.width = WIRED_CARD_WIDTH;
    if(!resolvedCardStyle.minWidth) resolvedCardStyle.minWidth = WIRED_CARD_WIDTH;
    // @ts-ignore
    if(!resolvedCardStyle.maxWidth) resolvedCardStyle.maxWidth = WIRED_CARD_WIDTH;
    if(!resolvedCardStyle.resize) resolvedCardStyle.resize = 'none';

    return (
        <NitroCardView className="nitro-wired" theme="primary-slim" uniqueKey="nitro-wired" isResizable={ false } style={ resolvedCardStyle }>
            <NitroCardHeaderView headerText={ LocalizeText('wiredfurni.title') } onCloseClick={ onClose } />
            <NitroCardContentView gap={ 0 }>
                <div className="nitro-wired__body">
                    { !!children && <div className="nitro-wired__section nitro-wired__section--body">{ children }</div> }
                    { (requiresFurni > WiredFurniType.STUFF_SELECTION_OPTION_NONE) &&
                        <>
                            <hr className="m-0 bg-dark" />
                            <div className="nitro-wired__section nitro-wired__section--selector">
                                { selectionPreview || <WiredFurniSelectorView /> }
                            </div>
                        </> }
                    { footer &&
                        <>
                            <hr className="m-0 bg-dark" />
                            <div className="nitro-wired__section nitro-wired__section--footer">
                                { footerCollapsible
                                    ? (
                                        <>
                                            <button className="nitro-wired__advanced-toggle" type="button" onClick={ () => setShowFooter(value => !value) }>
                                                { LocalizeText(showFooter ? 'wiredfurni.params.sources.collapse' : 'wiredfurni.params.sources.expand') }
                                            </button>
                                            { showFooter && <div className="nitro-wired__advanced-body">{ footer }</div> }
                                        </>
                                    )
                                    : footer }
                            </div>
                        </> }
                    <hr className="m-0 bg-dark" />
                    <div className="flex items-center gap-1 nitro-wired__actions p-2">
                        <Button disabled={ !roomSettings.canModify } fullWidth variant="success" onClick={ onSave }>{ LocalizeText('wiredfurni.ready') }</Button>
                        <Button fullWidth variant="secondary" onClick={ onClose }>{ LocalizeText('cancel') }</Button>
                    </div>
                </div>
            </NitroCardContentView>
        </NitroCardView>
    );
};

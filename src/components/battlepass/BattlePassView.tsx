import { FC, useEffect, useState } from 'react';
import { AddEventLinkTracker, ILinkEventTracker, LocalizeText, RemoveLinkEventTracker } from '../../api';
import { NitroCardHeaderView, NitroCardView, NitroCardContentView } from '../../common';
import { useBattlePass } from '../../hooks';
import { BattlePassExperienceView } from './views/experience/BattlePassExperienceView';
import { BattlePassRewardsView } from './views/rewards/BattlePassRewardsView';
import { BattlePassChallengesView } from './views/challenges/BattlePassChallengesView';
import { IBattlePassCategory } from '@nitrots/nitro-renderer';
import { BattlePassCategoryDetailsView } from './views/challenges/BattlePassCategoryDetailsView';

export const BattlePassView: FC<{}> = props =>
{
    const [ isVisible, setIsVisible ] = useState(false);
    const { parser, fetchBattlePassData } = useBattlePass();
    const [ selectedCategory, setSelectedCategory ] = useState<IBattlePassCategory>(null);

    useEffect(() =>
    {
        const linkTracker: ILinkEventTracker = {
            linkReceived: (url: string) =>
            {
                const parts = url.split('/');

                if(parts.length < 2) return;

                switch(parts[1])
                {
                    case 'show':
                        setIsVisible(true);
                        return;
                    case 'hide':
                        setIsVisible(false);
                        return;
                    case 'toggle':
                        setIsVisible(prevValue => !prevValue);
                        return;
                }
            },
            eventUrlPrefix: 'battlepass/'
        };

        AddEventLinkTracker(linkTracker);

        return () => RemoveLinkEventTracker(linkTracker);
    }, []);

    useEffect(() =>
    {
        if(isVisible) fetchBattlePassData();
    }, [ isVisible, fetchBattlePassData ]);

    if(!isVisible || !parser) return null;

    return (
        <NitroCardView uniqueKey="battlepass" className="nitro-battlepass" theme="primary">
            <NitroCardHeaderView headerText={ LocalizeText('battlepass.title') } onCloseClick={ () => setIsVisible(false) } />
            <NitroCardContentView className="p-0 overflow-hidden">
                <div className="battlepass-container">
                    <div className="battlepass-header d-flex flex-column p-2">
                        <div className="battlepass-season-info text-center font-weight-bold mb-2">
                            { LocalizeText('battlepass.season.info', ['chapter', 'season'], [parser.chapter.toString(), parser.season.toString()]) }
                        </div>
                        <div className="d-flex w-100">
                            <div className="battlepass-left-column">
                                <BattlePassExperienceView parser={ parser } />
                                <BattlePassRewardsView rewards={ parser.rewards } isVip={ parser.isVip } currentLevel={ parser.currentLevel } />
                            </div>
                            <div className="battlepass-right-column flex-grow-1">
                                { !selectedCategory && (
                                    <BattlePassChallengesView categories={ parser.categories } onSelectCategory={ setSelectedCategory } />
                                )}
                                { selectedCategory && (
                                    <BattlePassCategoryDetailsView category={ selectedCategory } onBack={ () => setSelectedCategory(null) } />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </NitroCardContentView>
        </NitroCardView>
    );
}

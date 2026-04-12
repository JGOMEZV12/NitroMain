import { BattlePassParser } from '@nitrots/nitro-renderer';
import { FC } from 'react';
import { GetSessionDataManager, LocalizeText } from '../../../../api';
import { Flex, LayoutAvatarImageView } from '../../../../common';

export const BattlePassExperienceView: FC<{ parser: BattlePassParser }> = ({ parser }) =>
{
    const username = GetSessionDataManager().userName;
    const figure = GetSessionDataManager().figure;
    const progress = (parser.currentXp / parser.xpToNextLevel) * 100;

    return (
        <div className="battlepass-experience-container p-2 mb-2 border-bottom">
            <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-container">
                    <LayoutAvatarImageView figure={ figure } direction={ 2 } headOnly={ true } />
                </div>
                <div className="user-info">
                    <div className="username font-weight-bold">{ username }</div>
                    <div className="level-badge">{ LocalizeText('battlepass.level', ['level'], [parser.currentLevel.toString()]) }</div>
                </div>
                <div className="ranking-info ms-auto text-center">
                    <div className="ranking-icon">
                        <div className="ranking-number">{ parser.ranking }º</div>
                    </div>
                    <div className="ranking-text small">{ LocalizeText('battlepass.ranking') }</div>
                </div>
            </div>
            <div className="experience-bar-container">
                <div className="experience-bar">
                    <div className="experience-progress" style={{ width: `${progress}%` }}></div>
                    <div className="experience-text small">{ parser.currentXp }/{ parser.xpToNextLevel }</div>
                </div>
            </div>
        </div>
    );
}

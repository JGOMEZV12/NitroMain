import { IBattlePassReward } from '@nitrots/nitro-renderer';
import { FC } from 'react';
import { LocalizeText } from '../../../../api';
import { Base, Flex } from '../../../../common';

export const BattlePassRewardsView: FC<{ rewards: IBattlePassReward[], isVip: boolean, currentLevel: number }> = ({ rewards, isVip, currentLevel }) =>
{
    return (
        <div className="battlepass-rewards-container">
            <div className="rewards-title font-weight-bold mb-1">{ LocalizeText('battlepass.rewards.title') }</div>
            <div className="rewards-list-scrollable">
                { rewards.map((reward, index) => (
                    <div key={ index } className={`reward-row d-flex align-items-center mb-1 ${ currentLevel >= reward.level ? 'reached' : '' }`}>
                        <div className="reward-item normal-reward border rounded p-1 d-flex center">
                            <Base className="reward-icon" style={{ backgroundImage: `url(${ reward.normalRewardIcon })` }} />
                            { reward.normalClaimed && <div className="claimed-check">✓</div> }
                        </div>
                        <div className="reward-level mx-2 font-weight-bold">{ reward.level }</div>
                        <div className={`reward-item vip-reward border rounded p-1 d-flex center ${ !isVip ? 'locked' : '' }`}>
                            <Base className="reward-icon" style={{ backgroundImage: `url(${ reward.vipRewardIcon })` }} />
                            { reward.vipClaimed && <div className="claimed-check">✓</div> }
                            <div className="vip-badge">VIP</div>
                            { !isVip && <div className="lock-icon">🔒</div> }
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

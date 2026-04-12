import { IBattlePassCategory } from '@nitrots/nitro-renderer';
import { FC } from 'react';
import { LocalizeText } from '../../../../api';
import { Base } from '../../../../common';

export const BattlePassCategoryDetailsView: FC<{ category: IBattlePassCategory, onBack: () => void }> = ({ category, onBack }) =>
{
    return (
        <div className="battlepass-category-details p-2">
            <div className="d-flex align-items-center mb-3">
                <div className="back-button pointer me-2 font-weight-bold" onClick={ onBack }>«</div>
                <div className="category-header d-flex align-items-center">
                    <Base className="category-small-icon me-2" style={{ backgroundImage: `url(${ category.icon })`, width: '40px', height: '40px', backgroundSize: 'contain' }} />
                    <div className="d-flex flex-column">
                        <div className="category-name font-weight-bold">{ category.name }</div>
                        <div className="category-description small text-muted">{ category.description }</div>
                    </div>
                </div>
            </div>
            <div className="challenges-list">
                { category.challenges.map((challenge, index) => {
                    const progress = (challenge.currentProgress / challenge.totalProgress) * 100;
                    return (
                        <div key={ index } className="challenge-item border rounded p-2 mb-2 d-flex align-items-center">
                            <Base className="challenge-icon me-2" style={{ backgroundImage: `url(${ challenge.icon })`, width: '40px', height: '40px', backgroundSize: 'contain' }} />
                            <div className="flex-grow-1">
                                <div className="d-flex justify-content-between mb-1">
                                    <div className="challenge-name font-weight-bold small">{ challenge.name }</div>
                                    <div className="challenge-xp-reward badge bg-warning text-dark small">{ challenge.xpReward } XP</div>
                                </div>
                                <div className="challenge-desc small mb-1">{ challenge.description }</div>
                                <div className="challenge-progress-container w-100 bg-light border" style={{ height: '10px' }}>
                                    <div className="challenge-progress bg-success" style={{ width: `${ progress }%`, height: '100%' }}></div>
                                </div>
                                <div className="challenge-progress-text text-end small" style={{ fontSize: '10px' }}>{ challenge.currentProgress }/{ challenge.totalProgress }</div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

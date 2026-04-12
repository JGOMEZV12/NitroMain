import { IBattlePassCategory } from '@nitrots/nitro-renderer';
import { FC } from 'react';
import { LocalizeText } from '../../../../api';
import { Base } from '../../../../common';

export const BattlePassChallengesView: FC<{ categories: IBattlePassCategory[], onSelectCategory: (category: IBattlePassCategory) => void }> = ({ categories, onSelectCategory }) =>
{
    return (
        <div className="battlepass-challenges-container p-2">
            <div className="challenges-title font-weight-bold mb-2 text-uppercase border-bottom pb-1">{ LocalizeText('battlepass.challenges.to_complete') }</div>
            <div className="categories-grid">
                { categories.map((category, index) => (
                    <div key={ index } className="category-card border rounded p-3 d-flex flex-column align-items-center justify-content-center pointer" onClick={ () => onSelectCategory(category) }>
                        <div className="category-icon mb-2">
                            <Base style={{ backgroundImage: `url(${ category.icon })`, width: '100px', height: '100px', backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }} />
                        </div>
                        <div className="category-name text-center font-weight-bold text-uppercase">{ category.name }</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

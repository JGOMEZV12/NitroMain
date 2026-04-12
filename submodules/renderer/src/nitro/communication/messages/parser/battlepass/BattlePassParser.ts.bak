import { IMessageDataWrapper, IMessageParser } from '../../../../../api';
import { IBattlePassCategory, IBattlePassChallenge, IBattlePassReward } from './IBattlePassData';

export class BattlePassParser implements IMessageParser {
    private _chapter: number;
    private _season: number;
    private _secondsUntilExpiration: number;
    private _currentLevel: number;
    private _currentXp: number;
    private _xpToNextLevel: number;
    private _ranking: number;
    private _isVip: boolean;
    private _rewards: IBattlePassReward[];
    private _categories: IBattlePassCategory[];

    public flush(): boolean {
        this._rewards = [];
        this._categories = [];
        return true;
    }

    public parse(wrapper: IMessageDataWrapper): boolean {
        if (!wrapper) return false;

        this._chapter = wrapper.readInt();
        this._season = wrapper.readInt();
        this._secondsUntilExpiration = wrapper.readInt();
        this._currentLevel = wrapper.readInt();
        this._currentXp = wrapper.readInt();
        this._xpToNextLevel = wrapper.readInt();
        this._ranking = wrapper.readInt();
        this._isVip = wrapper.readBoolean();

        this._rewards = [];
        let rewardCount = wrapper.readInt();
        while (rewardCount > 0) {
            this._rewards.push({
                level: wrapper.readInt(),
                normalRewardName: wrapper.readString(),
                normalRewardIcon: wrapper.readString(),
                normalClaimed: wrapper.readBoolean(),
                vipRewardName: wrapper.readString(),
                vipRewardIcon: wrapper.readString(),
                vipClaimed: wrapper.readBoolean(),
                isVipOnly: wrapper.readBoolean()
            });
            rewardCount--;
        }

        this._categories = [];
        let categoryCount = wrapper.readInt();
        while (categoryCount > 0) {
            const categoryId = wrapper.readInt();
            const categoryName = wrapper.readString();
            const categoryDesc = wrapper.readString();
            const categoryIcon = wrapper.readString();

            const challenges: IBattlePassChallenge[] = [];
            let challengeCount = wrapper.readInt();
            while (challengeCount > 0) {
                challenges.push({
                    id: wrapper.readInt(),
                    name: wrapper.readString(),
                    description: wrapper.readString(),
                    currentProgress: wrapper.readInt(),
                    totalProgress: wrapper.readInt(),
                    xpReward: wrapper.readInt(),
                    icon: wrapper.readString()
                });
                challengeCount--;
            }

            this._categories.push({
                id: categoryId,
                name: categoryName,
                description: categoryDesc,
                icon: categoryIcon,
                challenges
            });
            categoryCount--;
        }

        return true;
    }

    public get chapter(): number { return this._chapter; }
    public get season(): number { return this._season; }
    public get secondsUntilExpiration(): number { return this._secondsUntilExpiration; }
    public get currentLevel(): number { return this._currentLevel; }
    public get currentXp(): number { return this._currentXp; }
    public get xpToNextLevel(): number { return this._xpToNextLevel; }
    public get ranking(): number { return this._ranking; }
    public get isVip(): boolean { return this._isVip; }
    public get rewards(): IBattlePassReward[] { return this._rewards; }
    public get categories(): IBattlePassCategory[] { return this._categories; }
}

export interface IBattlePassReward {
    level: number;
    normalRewardName: string;
    normalRewardIcon: string;
    normalClaimed: boolean;
    vipRewardName: string;
    vipRewardIcon: string;
    vipClaimed: boolean;
    isVipOnly: boolean;
}

export interface IBattlePassChallenge {
    id: number;
    name: string;
    description: string;
    currentProgress: number;
    totalProgress: number;
    xpReward: number;
    icon: string;
}

export interface IBattlePassCategory {
    id: number;
    name: string;
    description: string;
    icon: string;
    challenges: IBattlePassChallenge[];
}

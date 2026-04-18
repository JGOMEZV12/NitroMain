import { WiredTriggerLayoutCode } from '../../../../api';
import { WiredTriggerAvatarEnterRoomView } from './WiredTriggerAvatarEnterRoomView';
import { WiredTriggerAvatarLeaveRoomView } from './WiredTriggerAvatarLeaveRoomView';
import { WiredTriggerAvatarSaysSomethingView } from './WiredTriggerAvatarSaysSomethingView';
import { WiredTriggerAvatarWalksOffFurniView } from './WiredTriggerAvatarWalksOffFurniView';
import { WiredTriggerAvatarWalksOnFurniView } from './WiredTriggerAvatarWalksOnFurni';
import { WiredTriggerBotReachedAvatarView } from './WiredTriggerBotReachedAvatarView';
import { WiredTriggerBotReachedStuffView } from './WiredTriggerBotReachedStuffView';
import { WiredTriggerClickFurniView } from './WiredTriggerClickFurniView';
import { WiredTriggerClickTileView } from './WiredTriggerClickTileView';
import { WiredTriggerClickUserView } from './WiredTriggerClickUserView';
import { WiredTriggerClockCounterView } from './WiredTriggerClockCounterView';
import { WiredTriggerCollisionView } from './WiredTriggerCollisionView';
import { WiredTriggerUserPerformsActionView } from './WiredTriggerUserPerformsActionView';
import { WiredTriggerVariableChangedView } from './WiredTriggerVariableChangedView';
import { WiredTriggerExecuteOnceView } from './WiredTriggerExecuteOnceView';
import { WiredTriggerExecutePeriodicallyLongView } from './WiredTriggerExecutePeriodicallyLongView';
import { WiredTriggerExecutePeriodicallyView } from './WiredTriggerExecutePeriodicallyView';
import { WiredTriggerExecutePeriodicallyShortView } from './WiredTriggerExecutePeriodicallyShortView';
import { WiredTriggerGameEndsView } from './WiredTriggerGameEndsView';
import { WiredTriggerGameStartsView } from './WiredTriggerGameStartsView';
import { WiredTriggerScoreAchievedView } from './WiredTriggerScoreAchievedView';
import { WiredTriggerReceiveSignalView } from './WiredTriggerReceiveSignalView';
import { WiredTriggerToggleFurniView } from './WiredTriggerToggleFurniView';

export const WiredTriggerLayoutCodeView = (code: number) =>
{
    switch(code)
    {
        case WiredTriggerLayoutCode.AVATAR_ENTERS_ROOM:
            return <WiredTriggerAvatarEnterRoomView />;
        case WiredTriggerLayoutCode.AVATAR_LEAVES_ROOM:
            return <WiredTriggerAvatarLeaveRoomView />;
        case WiredTriggerLayoutCode.AVATAR_SAYS_SOMETHING:
            return <WiredTriggerAvatarSaysSomethingView />;
        case WiredTriggerLayoutCode.AVATAR_WALKS_OFF_FURNI:
            return <WiredTriggerAvatarWalksOffFurniView />;
        case WiredTriggerLayoutCode.AVATAR_WALKS_ON_FURNI:
            return <WiredTriggerAvatarWalksOnFurniView />;
        case WiredTriggerLayoutCode.BOT_REACHED_AVATAR:
            return <WiredTriggerBotReachedAvatarView />;
        case WiredTriggerLayoutCode.BOT_REACHED_STUFF:
            return <WiredTriggerBotReachedStuffView />;
        case WiredTriggerLayoutCode.CLICK_FURNI:
            return <WiredTriggerClickFurniView />;
        case WiredTriggerLayoutCode.CLICK_TILE:
            return <WiredTriggerClickTileView />;
        case WiredTriggerLayoutCode.CLICK_USER:
            return <WiredTriggerClickUserView />;
        case WiredTriggerLayoutCode.CLOCK_COUNTER:
            return <WiredTriggerClockCounterView />;
        case WiredTriggerLayoutCode.VARIABLE_CHANGED:
            return <WiredTriggerVariableChangedView />;
        case WiredTriggerLayoutCode.USER_PERFORMS_ACTION:
            return <WiredTriggerUserPerformsActionView />;
        case WiredTriggerLayoutCode.COLLISION:
            return <WiredTriggerCollisionView />;
        case WiredTriggerLayoutCode.EXECUTE_ONCE:
            return <WiredTriggerExecuteOnceView />;
        case WiredTriggerLayoutCode.EXECUTE_PERIODICALLY:
            return <WiredTriggerExecutePeriodicallyView />;
        case WiredTriggerLayoutCode.EXECUTE_PERIODICALLY_SHORT:
            return <WiredTriggerExecutePeriodicallyShortView />;
        case WiredTriggerLayoutCode.EXECUTE_PERIODICALLY_LONG:
            return <WiredTriggerExecutePeriodicallyLongView />;
        case WiredTriggerLayoutCode.GAME_ENDS:
            return <WiredTriggerGameEndsView />;
        case WiredTriggerLayoutCode.GAME_STARTS:
            return <WiredTriggerGameStartsView />;
        case WiredTriggerLayoutCode.SCORE_ACHIEVED:
            return <WiredTriggerScoreAchievedView />;
        case WiredTriggerLayoutCode.TOGGLE_FURNI:
            return <WiredTriggerToggleFurniView />;
        case WiredTriggerLayoutCode.RECEIVE_SIGNAL:
            return <WiredTriggerReceiveSignalView />;
    }

    return null;
};

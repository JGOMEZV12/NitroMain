import { WiredConditionLayoutCode } from '../../../../api';
import { WiredConditionActorHasHandItemView } from './WiredConditionActorHasHandItem';
import { WiredConditionActorDirView } from './WiredConditionActorDirView';
import { WiredConditionActorIsGroupMemberView } from './WiredConditionActorIsGroupMemberView';
import { WiredConditionActorIsOnFurniView } from './WiredConditionActorIsOnFurniView';
import { WiredConditionActorIsTeamMemberView } from './WiredConditionActorIsTeamMemberView';
import { WiredConditionActorIsWearingBadgeView } from './WiredConditionActorIsWearingBadgeView';
import { WiredConditionActorIsWearingEffectView } from './WiredConditionActorIsWearingEffectView';
import { WiredConditionCounterTimeMatchesView } from './WiredConditionCounterTimeMatchesView';
import { WiredConditionDateRangeView } from './WiredConditionDateRangeView';
import { WiredConditionMatchDateView } from './WiredConditionMatchDateView';
import { WiredConditionMatchTimeView } from './WiredConditionMatchTimeView';
import { WiredConditionHasAltitudeView } from './WiredConditionHasAltitudeView';
import { WiredConditionMovementValidationView } from './WiredConditionMovementValidationView';
import { WiredConditionFurniHasAvatarOnView } from './WiredConditionFurniHasAvatarOnView';
import { WiredConditionFurniHasFurniOnView } from './WiredConditionFurniHasFurniOnView';
import { WiredConditionFurniHasNotFurniOnView } from './WiredConditionFurniHasNotFurniOnView';
import { WiredConditionFurniIsOfTypeView } from './WiredConditionFurniIsOfTypeView';
import { WiredConditionFurniMatchesSnapshotView } from './WiredConditionFurniMatchesSnapshotView';
import { WiredConditionHasVariableView } from './WiredConditionHasVariableView';
import { WiredConditionVariableAgeMatchView } from './WiredConditionVariableAgeMatchView';
import { WiredConditionVariableValueMatchView } from './WiredConditionVariableValueMatchView';
import { WiredConditionTimeElapsedLessView } from './WiredConditionTimeElapsedLessView';
import { WiredConditionTimeElapsedMoreView } from './WiredConditionTimeElapsedMoreView';
import { WiredConditionTeamHasRankView } from './WiredConditionTeamHasRankView';
import { WiredConditionTeamHasScoreView } from './WiredConditionTeamHasScoreView';
import { WiredConditionTriggererMatchView } from './WiredConditionTriggererMatchView';
import { WiredConditionUserPerformsActionView } from './WiredConditionUserPerformsActionView';
import { WiredConditionUserCountInRoomView } from './WiredConditionUserCountInRoomView';
import { WiredConditionSelectionQuantityView } from './WiredConditionSelectionQuantityView';

export const WiredConditionLayoutView = (code: number) =>
{
    switch(code)
    {
        case WiredConditionLayoutCode.ACTOR_HAS_HANDITEM:
            return <WiredConditionActorHasHandItemView />;
        case WiredConditionLayoutCode.NOT_ACTOR_HAS_HANDITEM:
            return <WiredConditionActorHasHandItemView negative={ true } />;
        case WiredConditionLayoutCode.ACTOR_DIR:
            return <WiredConditionActorDirView />;
        case WiredConditionLayoutCode.SLC_QUANTITY:
            return <WiredConditionSelectionQuantityView />;
        case WiredConditionLayoutCode.HAS_VAR:
            return <WiredConditionHasVariableView />;
        case WiredConditionLayoutCode.NEG_HAS_VAR:
            return <WiredConditionHasVariableView negative={ true } />;
        case WiredConditionLayoutCode.VAR_VAL_MATCH:
            return <WiredConditionVariableValueMatchView />;
        case WiredConditionLayoutCode.VAR_AGE_MATCH:
            return <WiredConditionVariableAgeMatchView />;
        case WiredConditionLayoutCode.TRIGGERER_MATCH:
            return <WiredConditionTriggererMatchView />;
        case WiredConditionLayoutCode.NOT_TRIGGERER_MATCH:
            return <WiredConditionTriggererMatchView negative={ true } />;
        case WiredConditionLayoutCode.ACTOR_IS_GROUP_MEMBER:
            return <WiredConditionActorIsGroupMemberView />;
        case WiredConditionLayoutCode.NOT_ACTOR_IN_GROUP:
            return <WiredConditionActorIsGroupMemberView negative={ true } />;
        case WiredConditionLayoutCode.ACTOR_IS_ON_FURNI:
            return <WiredConditionActorIsOnFurniView />;
        case WiredConditionLayoutCode.NOT_ACTOR_ON_FURNI:
            return <WiredConditionActorIsOnFurniView negative={ true } />;
        case WiredConditionLayoutCode.ACTOR_IS_IN_TEAM:
            return <WiredConditionActorIsTeamMemberView />;
        case WiredConditionLayoutCode.NOT_ACTOR_IN_TEAM:
            return <WiredConditionActorIsTeamMemberView negative={ true } />;
        case WiredConditionLayoutCode.ACTOR_IS_WEARING_BADGE:
            return <WiredConditionActorIsWearingBadgeView />;
        case WiredConditionLayoutCode.NOT_ACTOR_WEARS_BADGE:
            return <WiredConditionActorIsWearingBadgeView negative={ true } />;
        case WiredConditionLayoutCode.ACTOR_IS_WEARING_EFFECT:
            return <WiredConditionActorIsWearingEffectView />;
        case WiredConditionLayoutCode.NOT_ACTOR_WEARING_EFFECT:
            return <WiredConditionActorIsWearingEffectView negative={ true } />;
        case WiredConditionLayoutCode.DATE_RANGE_ACTIVE:
            return <WiredConditionDateRangeView />;
        case WiredConditionLayoutCode.MOVEMENT_VALIDATION:
            return <WiredConditionMovementValidationView />;
        case WiredConditionLayoutCode.MATCH_TIME:
            return <WiredConditionMatchTimeView />;
        case WiredConditionLayoutCode.MATCH_DATE:
            return <WiredConditionMatchDateView />;
        case WiredConditionLayoutCode.FURNIS_HAVE_AVATARS:
            return <WiredConditionFurniHasAvatarOnView />;
        case WiredConditionLayoutCode.FURNI_NOT_HAVE_HABBO:
            return <WiredConditionFurniHasAvatarOnView negative={ true } />;
        case WiredConditionLayoutCode.HAS_STACKED_FURNIS:
            return <WiredConditionFurniHasFurniOnView />;
        case WiredConditionLayoutCode.NOT_HAS_STACKED_FURNIS:
            return <WiredConditionFurniHasNotFurniOnView />;
        case WiredConditionLayoutCode.STUFF_TYPE_MATCHES:
            return <WiredConditionFurniIsOfTypeView />;
        case WiredConditionLayoutCode.NOT_FURNI_IS_OF_TYPE:
            return <WiredConditionFurniIsOfTypeView negative={ true } />;
        case WiredConditionLayoutCode.STATES_MATCH:
            return <WiredConditionFurniMatchesSnapshotView />;
        case WiredConditionLayoutCode.NOT_STATES_MATCH:
            return <WiredConditionFurniMatchesSnapshotView negative={ true } />;
        case WiredConditionLayoutCode.TIME_ELAPSED_LESS:
            return <WiredConditionTimeElapsedLessView />;
        case WiredConditionLayoutCode.TIME_ELAPSED_MORE:
            return <WiredConditionTimeElapsedMoreView />;
        case WiredConditionLayoutCode.USER_COUNT_IN:
        case WiredConditionLayoutCode.NOT_USER_COUNT_IN:
            return <WiredConditionUserCountInRoomView />;
        case WiredConditionLayoutCode.COUNTER_TIME_MATCHES:
            return <WiredConditionCounterTimeMatchesView />;
        case WiredConditionLayoutCode.USER_PERFORMS_ACTION:
            return <WiredConditionUserPerformsActionView />;
        case WiredConditionLayoutCode.NOT_USER_PERFORMS_ACTION:
            return <WiredConditionUserPerformsActionView negative={ true } />;
        case WiredConditionLayoutCode.HAS_ALTITUDE:
            return <WiredConditionHasAltitudeView />;
        case WiredConditionLayoutCode.TEAM_HAS_SCORE:
            return <WiredConditionTeamHasScoreView />;
        case WiredConditionLayoutCode.TEAM_HAS_RANK:
            return <WiredConditionTeamHasRankView />;
    }

    return null;
};

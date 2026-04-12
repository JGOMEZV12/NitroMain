import { IMessageEvent } from '../../../../../api';
import { BattlePassParser } from '../../parser/battlepass/BattlePassParser';

export class BattlePassEvent implements IMessageEvent
{
    private _parser: BattlePassParser;

    constructor(callBack: Function)
    {
        this._parser = new BattlePassParser();
    }

    public getParser(): BattlePassParser
    {
        return this._parser;
    }

    public dispose(): void
    {
        return;
    }
}

import { env } from "../../config/env.ts";
import * as zsa   from "../../utils/zegoServerAssistant.ts";

type GetTokenInput = {
    userId: string;
    roomId: string | null;
};


type GetTokenOutput = {
    token: string;
    appID?: number;
};

export const getTokenService =  (getTokenInput: GetTokenInput): GetTokenOutput => {   

    const token = zsa.generateToken04(
        env.ZEGO_APP_ID, // appId
        getTokenInput.userId, // userId
        env.ZEGO_SERVER_SECRET, // secret
        env.ZEGO_TOKEN_EXPIRE_SECONDS, // effectiveTimeInSeconds
        "" // payload (optional)
    )

    return {
        token,
        appID: Number(env.ZEGO_APP_ID)
    }
};
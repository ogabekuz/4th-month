import { ISuccesRes } from "src/interfaces/succes-Res";

export const getSuccessRes = (
    data: object,
    statusCode: number = 200,
): ISuccesRes => {
    return {
        statusCode,
        message: 'success',
        data,
    };
};
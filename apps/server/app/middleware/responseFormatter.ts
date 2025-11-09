import { Context } from 'egg';
import { ApiError, ResponseRaw } from '../core/response';

type Next = () => Promise<unknown>;

export default function responseFormatter() {
  return async function formatResponse(ctx: Context, next: Next) {
    try {
      const result = await next();
      const body = ctx.body ?? result;

      if (body instanceof ResponseRaw) {
        ctx.body = body.value;
        return;
      }

      ctx.body = {
        code: 0,
        msg: 'success',
        data: body,
      };
    } catch (err) {
      ctx.logger.error('[responseFormatter] caught error: %o', err);

      const isApiError = err instanceof ApiError;
      const isError = err instanceof Error;

      ctx.body = {
        code: isApiError ? err.code : -1,
        msg: isError ? err.message : `${err}`,
      };
    }
  };
}

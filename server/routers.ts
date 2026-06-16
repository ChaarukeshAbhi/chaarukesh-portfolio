import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { ENV } from "./_core/env";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { createContactMessage, getContactMessages } from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required").max(255),
          email: z.string().email("Invalid email address"),
          message: z.string().min(1, "Message is required").max(5000),
        })
      )
      .mutation(async ({ input }) => {
        await createContactMessage({
          name: input.name,
          email: input.email,
          message: input.message,
        });

        if (ENV.forgeApiUrl && ENV.forgeApiKey) {
          const delivered = await notifyOwner({
            title: `New portfolio message from ${input.name}`,
            content: [
              `Name: ${input.name}`,
              `Email: ${input.email}`,
              "",
              "Message:",
              input.message,
            ].join("\n"),
          });

          if (!delivered) {
            console.warn("[Contact] Message saved, but owner notification was not delivered");
          }
        }

        return { success: true };
      }),

    getMessages: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return getContactMessages();
    }),
  }),
});

export type AppRouter = typeof appRouter;

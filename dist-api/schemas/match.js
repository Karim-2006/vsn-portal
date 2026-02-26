import { z } from 'zod';
export const createMatchSchema = z.object({
    body: z.object({
        date: z.string().datetime(),
        venue: z.string().min(1, "Venue is required"),
        match_type: z.enum(['T20', 'ODI', 'Test']).describe("Match type must be T20, ODI, or Test"),
        home_team_name: z.string().min(1, "Home team name is required"),
        away_team_name: z.string().min(1, "Away team name is required"),
    }),
});
export const updateMatchSchema = z.object({
    body: z.object({
        date: z.string().datetime().optional(),
        venue: z.string().min(1).optional(),
        status: z.enum(['SCHEDULED', 'LIVE', 'COMPLETED', 'ABANDONED']).optional(),
        toss_winner: z.string().optional(),
        toss_decision: z.enum(['BAT', 'BOWL']).optional(),
        winner: z.string().optional(),
        margin: z.string().optional(),
    }),
});
export const addSquadSchema = z.object({
    body: z.object({
        student_id: z.string().uuid(),
        team_side: z.enum(['HOME', 'AWAY']),
        is_captain: z.boolean().optional(),
        is_wicket_keeper: z.boolean().optional(),
    })
});
export const recordBallSchema = z.object({
    body: z.object({
        inning_number: z.number().int(),
        over_number: z.number().int(),
        ball_number: z.number().int(),
        bowler_name: z.string(),
        batsman_name: z.string(),
        non_striker_name: z.string(),
        runs_scored: z.number().int().min(0),
        extras: z.number().int().min(0),
        extra_type: z.enum(['WIDE', 'NO_BALL', 'BYE', 'LEG_BYE']).optional(),
        is_wicket: z.boolean(),
        wicket_type: z.enum(['BOWLED', 'CAUGHT', 'LBW', 'RUN_OUT', 'STUMPED']).optional(),
        dismissed_player_name: z.string().optional(),
    })
});

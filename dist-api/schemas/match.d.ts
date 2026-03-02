import { z } from 'zod';
export declare const createMatchSchema: z.ZodObject<{
    body: z.ZodObject<{
        date: z.ZodString;
        venue: z.ZodString;
        match_type: z.ZodEnum<{
            ODI: "ODI";
            Test: "Test";
            T20: "T20";
        }>;
        home_team_name: z.ZodString;
        away_team_name: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateMatchSchema: z.ZodObject<{
    body: z.ZodObject<{
        date: z.ZodOptional<z.ZodString>;
        venue: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<{
            SCHEDULED: "SCHEDULED";
            COMPLETED: "COMPLETED";
            LIVE: "LIVE";
            ABANDONED: "ABANDONED";
        }>>;
        toss_winner: z.ZodOptional<z.ZodString>;
        toss_decision: z.ZodOptional<z.ZodEnum<{
            BAT: "BAT";
            BOWL: "BOWL";
        }>>;
        winner: z.ZodOptional<z.ZodString>;
        margin: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const addSquadSchema: z.ZodObject<{
    body: z.ZodObject<{
        student_id: z.ZodString;
        team_side: z.ZodEnum<{
            HOME: "HOME";
            AWAY: "AWAY";
        }>;
        is_captain: z.ZodOptional<z.ZodBoolean>;
        is_wicket_keeper: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const recordBallSchema: z.ZodObject<{
    body: z.ZodObject<{
        inning_number: z.ZodNumber;
        over_number: z.ZodNumber;
        ball_number: z.ZodNumber;
        bowler_name: z.ZodString;
        batsman_name: z.ZodString;
        non_striker_name: z.ZodString;
        runs_scored: z.ZodNumber;
        extras: z.ZodNumber;
        extra_type: z.ZodOptional<z.ZodEnum<{
            WIDE: "WIDE";
            NO_BALL: "NO_BALL";
            BYE: "BYE";
            LEG_BYE: "LEG_BYE";
        }>>;
        is_wicket: z.ZodBoolean;
        wicket_type: z.ZodOptional<z.ZodEnum<{
            BOWLED: "BOWLED";
            CAUGHT: "CAUGHT";
            LBW: "LBW";
            RUN_OUT: "RUN_OUT";
            STUMPED: "STUMPED";
        }>>;
        dismissed_player_name: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
